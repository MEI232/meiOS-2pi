window.onerror = function(error) {
  open('systemInformation')
  document.getElementById('sysInfo1').innerHTML = '<img src="meiOS/assets/error.png" height="100" width="150">'
  document.getElementById('sysInfo2').innerHTML = 'System error occured: ' + error;
  
};