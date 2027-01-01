
* { margin: 0; padding: 0; box-sizing: border-box; font-family: monospace; }

body { background: #000; color: #00e5ff; text-align: center; padding: 15px; }

header h1 { font-size: 38px; letter-spacing: 6px; text-shadow: 0 0 20px #00e5ff; }
header p { color: #888; font-size: 12px; letter-spacing: 4px; margin-top: 5px; }

.core { position: relative; width: 180px; height: 180px; margin: 25px auto 10px; }
.ring { position: absolute; border-radius: 50%; border: 2px solid #00e5ff; }
.r1 { width: 180px; height: 180px; border-top-color: transparent; border-bottom-color: transparent; animation: spin 4s linear infinite; box-shadow: 0 0 20px #00e5ff; }
.r2 { width: 130px; height: 130px; top: 25px; left: 25px; border-left-color: transparent; border-right-color: transparent; animation: spin2 3s linear infinite; }
.center { width: 60px; height: 60px; background: #00e5ff; border-radius: 50%; position: absolute; top: 60px; left: 60px; box-shadow: 0 0 40px #00e5ff;
