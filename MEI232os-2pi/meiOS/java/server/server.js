//if(version == '1.8'){
  
//}else{
  
//}
//addResult('', 'Pinged MEI232os server')
//alert('hello')
if(username == 'MEI232'){
var userMuted = false
}


function updateMeiOS(){
  /*if(debugMode == false){
  swal('Error Occured', 'This feature is being repaired currently, expect this done in 1-2 days.', "error")
  }else{*/
  document.getElementById('meioslogo').innerHTML = 'Updating meiOS<br> <img src="https://mir-s3-cdn-cf.behance.net/project_modules/disp/04de2e31234507.564a1d23645bf.gif" height="30" width="50" />'
  top_bar.style.display = "none"
  dock_bar.style.display = "none";
  f.style.display = "none"
  closeAllOld()
  document.body.style.backgroundImage = "url('meiOS/assets/background/blackbackground.jpeg')";
  document.body.style.backgroundRepeat = 'no-repeat'
  document.body.style.backgroundSize = "cover"
  //}
  
  var meowx1 = document.createElement('script');
meowx1.src = 'meiOS/java/script.js';
document.body.appendChild(meowx1);
  console.log('meiOS/java/script.js')
  version = '1.8'
  setTimeout(UMS, 1000)
}
function UMS(){
  var meowx2 = document.createElement('script');
meowx2.src = 'meiOS/java/appManagment.js';
document.body.appendChild(meowx2);
  console.log('meiOS/java/appManagment.js')
  setTimeout(UMS2, 1000)
}
function UMS2(){
  var meowx3 = document.createElement('script');
meowx3.src = 'meiOS/java/chat.js';
document.body.appendChild(meowx3);
  console.log('meiOS/java/chat.js')
  setTimeout(UMS3, 1000)
}
function UMS3(){
  var meowx4 = document.createElement('script');
meowx4.src = 'meiOS/java/connect.js';
document.body.appendChild(meowx4);
  console.log('meiOS/java/connect.js')
  setTimeout(UMS4, 1000)
}
function UMS4(){
  var meowx5 = document.createElement('script');
meowx5.src = 'meiOS/java/error.js';
document.body.appendChild(meowx5);
  console.log('meiOS/java/error.js')
  setTimeout(UMS5, 1000)
}
function UMS5(){
  var meowx5 = document.createElement('script');
meowx5.src = 'meiOS/java/files.js';
document.body.appendChild(meowx5);
  console.log('meiOS/java/files.js')
  setTimeout(UMS6, 1000)
}
function UMS6(){
  var meowx5 = document.createElement('script');
meowx5.src = 'meiOS/java/pfp.js';
document.body.appendChild(meowx5);
  console.log('meiOS/java/pfp.js')
  document.getElementById('meioslogo').innerHTML = 'Update Complete!'
  setTimeout(startUp, 3000)
}
var updates = true
function checkUpdates(){
  if(updates == true){
  if(version == '1.8'){
    document.getElementById('background').innerHTML = 'Your meiOS is up to date on 1.8'
  }else{
    document.getElementById('background').innerHTML = 'You have a new update available:<br> <button onclick="updateMeiOS()">Update</button>'
  }
  }else{
    document.getElementById('background').innerHTML = 'Your meiOS is no longer<br> eligible to update'
  }
}
function updateNoMore(){
  updates = false
}
setTimeout(updateNoMore, 2160000)

