const net = require('net');
const readline = require('readline');

const PORT = 4000;
const HOST = 'localhost'; 

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const socket = net.createConnection({ host:HOST, port: PORT },() => {
  console.log('Conectado ao servidor de chat.');
});

socket.setEncoding('utf8');
socket.on('data', (data) => {
  process.stdout.write(data);
});

socket.on('end', () => {
  console.log('Conexão encerrada pelo servidor.');
  rl.close();
});

socket.on('error', (err) => {
  console.error('Erro na conexão:', err.message);
  rl.close();
});

rl.on('line',(line) =>{
  socket.write(line + '\n');
});
