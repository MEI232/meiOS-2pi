function chatAlign(){
  document.getElementById('background').innerHTML = 'Working on it...<br><button onclick="closeAlign()">^</button>'
}
var premium = false
function closeAlign(){
  document.getElementById('background').innerHTML = ''
}
function premiumMember(){
  if(premium == true){
    swal('Premium', 'You already have premium perks!', 'success')
  }else{
    swal('Premium', 'Purchase premium to get exclusive perks!', 'info'); 
    open('txtViewer')
    document.getElementById('theTextTitle').innerHTML = 'Purchase premium to get great perks! '
    document.getElementById('theText').innerHTML = 'meiOS <b style="color: cyan">Premium</b> basic - $0.99 <br><li>Get a <b style="color: cyan">Premium</b> diamond <li>Use chat commands! <li> Support meiOS <li>Upload a custom Player proFile Picture <li> More features coming soon! <br>meiOS <b style="color: cyan">Premium</b> ultra - $1.99 <br><li>All Features mentioned above <li>Access to admin commands such as !sysSay (System Broadcast) <li> Get an exclusive Ultra <b style="color: cyan">Premium</b> badge! <li> More features coming soon <br> What are you waiting for!   Purchase meiOS <b style="color: cyan">Premium</b> today: <br> <button onclick="showChrome(\'https://docs.google.com/forms/d/e/1FAIpQLScgGZCgLWyICv4_G_gI5ssD92nyqze3BJR_Y_FK8zPS70rztQ/viewform?embedded=true\')" style="color: cyan;">Purchase</button>'

       }
}
var vipstatus = document.getElementById('premiumStatus')
function setPremium(){
  
  vipstatus.innerHTML = 'You are a <b style="color: cyan">Premium</b> member! Thank you for supporting meiOS'
  
}
function setStaff(staffMember){
  if(staffMember == 'Owner'){
  vipstatus.innerHTML = 'You are a <b style="color: red;">' + staffMember + '</b>! Thank you for keeping meiOS safe for everyone!'
  }else if(staffMember == 'Moderator'){
    vipstatus.innerHTML = 'You are a <b style="color: blue;">' + staffMember + '</b>! Thank you for keeping meiOS safe for everyone!'
  }else if(staffMember == 'Admin'){
    vipstatus.innerHTML = 'You are a <b style="color: green;">' + staffMember + '</b>! Thank you for keeping meiOS safe for everyone!'
  }else if(staffMember == 'Developer'){
    vipstatus.innerHTML = 'You are a <b style="color: blue;">' + staffMember + '</b>! Thank you for keeping meiOS safe for everyone!'
  }
}
function muteUser(userNam){
  if(userNam == username){
    mute()
    userMuted = true
  }
}
function ban(time, reason){
  document.getElementById('meioslogo').innerHTML = '<b>Account suspended</b><br> <br>Information: <br> Ban Reason: ' + reason + '<br> Banned until: ' + time
  setup.style.display = 'none'
  clearTimeout(theTimeout)
}
function checkAccount(){
  var meowx1 = document.createElement('script');
meowx1.src = 'https://meiosbanlist.w3spaces.com/scripts.js';
document.body.appendChild(meowx1);
  setTimeout(checkAccount2, 500)
  
}
function checkAccount2(){
  if(userBanned == true){
    
  }else if(userBanned == false){
    const theTimeout = setTimeout(finishSetup, 4000)
  }
}

function reportUser(){
  
}