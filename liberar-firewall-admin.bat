@echo off
echo Liberando o FS22 AgroPlanner no Firewall do Windows...
echo Execute este arquivo como Administrador se o celular nao conseguir abrir o sistema.
echo.
netsh advfirewall firewall add rule name="FS22 AgroPlanner 3333" dir=in action=allow protocol=TCP localport=3333
echo.
echo Pronto. Agora inicie o sistema com iniciar-agroplanner.bat.
pause
