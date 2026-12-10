const { execFileSync } = require('child_process');
const path = require('path');

require('./generate-version');

if (process.platform === 'darwin') {
  execFileSync('sh', ['scripts/prepare-ios-frameworks.sh', 'Vendor/.archives'], {
    cwd: path.join(__dirname, '..'),
    stdio: 'inherit',
  });
}
