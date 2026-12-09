// Copia la web (raíz del repo) a desktop/app para empaquetarla.
const fs = require('fs'), path = require('path');
const raiz = path.join(__dirname, '..'), destino = path.join(__dirname, 'app');
fs.rmSync(destino, { recursive: true, force: true });
fs.mkdirSync(destino, { recursive: true });
for (const item of ['index.html', 'rutina.html', 'css', 'js', 'assets', 'manifest.webmanifest']) {
  fs.cpSync(path.join(raiz, item), path.join(destino, item), { recursive: true });
}
console.log('Web copiada a', destino);
