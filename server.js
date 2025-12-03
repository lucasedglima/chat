const net = require('net');

const PORT = 4000;
const clients = new Map();
const rooms = new Map();

function ensureRoom(roomName) {
  if (!rooms.has(roomName)) {
    rooms.set(roomName, new Set());
  }
}

function broadcast(roomName, message, exceptSocket = null) {
  const room = rooms.get(roomName);
  if (!room) return;

  for (const socket of room) {
    if (socket !== exceptSocket) {
      socket.write(message + '\n');
    }
  }
}

function removeClient(socket) {
  const info = clients.get(socket);
  if (!info) return;

  const { nickname, room } = info;
  const roomSet = rooms.get(room);
  if (roomSet) {
    roomSet.delete(socket);
    broadcast(room, `${nickname} saiu da sala.`, socket);
    if (roomSet.size === 0) {
      rooms.delete(room); 
    }
  }
  clients.delete(socket);
}

const server = net.createServer((socket) => {
  console.log('Novo cliente conectado:', socket.remoteAddress, socket.remotePort);

  socket.setEncoding('utf8');

  socket.write('Bem-vindo ao chat!\n');
  socket.write('Use /nick SEU_NOME para entrar.\n');

  socket.on('data', (data) => {
    const msg = data.toString().trim();
    if (msg.length === 0) return;

    const info = clients.get(socket);

    if (!info) {
      if (msg.startsWith('/nick ')) {
        const nickname = msg.substring(6).trim();
        if (!nickname) {
          socket.write('Nome inválido. Use: /nick SEU_NOME\n');
          return;
        }

        for (const [, c] of clients) {
          if (c.nickname === nickname) {
            socket.write('Esse nickname já está em uso. Tente outro.\n');
            return;
          }
        }

        const roomName = '#geral';
        ensureRoom(roomName);
        rooms.get(roomName).add(socket);
        clients.set(socket, { nickname, room: roomName });

        socket.write(`Você entrou como ${nickname} na sala ${roomName}.\n`);
        broadcast(roomName, `${nickname} entrou na sala.`, socket);
      } else {
        socket.write('Você precisa definir um nickname primeiro: /nick SEU_NOME\n');
      }
      return;
    }

    const { nickname, room } =info;

    if (msg.startsWith('/')) {
      const [command, ...rest]= msg.split(' ');
      const arg = rest.join(' ').trim();

      switch (command) {
        case '/join':
          if (!arg) {
            socket.write('Use: /join #nome_da_sala\n');
            break;
          }
          // Sai da sala atual
          const oldRoomSet = rooms.get(room);
          if (oldRoomSet) {
            oldRoomSet.delete(socket);
            broadcast(room, `${nickname} saiu da sala.`, socket);
            if (oldRoomSet.size === 0) {
              rooms.delete(room);
            }
          }
         
          ensureRoom(arg);
          rooms.get(arg).add(socket);
          info.room = arg; // atualiza sala
          socket.write(`Você entrou na sala ${arg}.\n`);
          broadcast(arg, `${nickname} entrou na sala.`, socket);
          break;

        case '/rooms':
          if (rooms.size === 0) {
            socket.write('Nenhuma sala ativa.\n');
          } else {
            const lista = Array.from(rooms.keys()).join(', ');
            socket.write('Salas ativas: ' + lista + '\n');
          }
          break;

        case '/users':
          const roomSet = rooms.get(room);
          if (!roomSet) {
            socket.write('Sala vazia.\n');
          } else {
            const nomes = Array.from(roomSet).map(s => clients.get(s).nickname);
            socket.write('Usuários na sala ' + room + ': ' + nomes.join(', ') + '\n');
          }
          break;
        case '/quit':
          socket.write('Saindo do chat...\n');
          socket.end();
          break;

        default:
          socket.write('Comando desconhecido. Comandos: /join, /rooms, /users, /quit\n');
      }
    } else {

      const formatted = `[${info.room}] ${nickname}: ${msg}`;
      console.log('MSG:', formatted);
      broadcast(info.room, formatted, socket);
      socket.write(`(você) ${formatted}\n`);
    }
  });

  socket.on('end',() => {
    console.log('Cliente desconectou.');
    removeClient(socket);
  });

  socket.on('error',(err) =>{ 
    console.log('Erro no cliente:', err.message);
    removeClient(socket);
  });
});

server.listen(PORT,() => {console.log(`Servidor de chat rodando na porta ${PORT}`);});
