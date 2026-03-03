version = '1.8'
var chatPin = '579956'
showVersion()
function mute() {
  document.getElementById('inputChat').innerHTML = 'Muted by a moderator '
}
function mutedAutoMod(reason) {
  document.getElementById('inputChat').innerHTML = 'Banned for this session by a Auto Moderator, reload your page to be unmuted. Reason: ' + reason
}
function unmute() {
  document.getElementById('inputChat').innerHTML = '<input type="text" id=input placeholder="Enter message here" />'
}
function clearChat() {
  document.getElementById('box').innerHTML = ''
}
function lockChat() {

}
function chatFilterChange() {
  //swal('Error Occurred', 'This feature is being repaired at the moment, give us up to 48 hours to fix this issue', 'error')
  //if (chatFilter == 'true') {
    swal('Error', 'You may not toggle the chat filter', 'error')
    /*swal({
      title: "Are you sure?",
      text: 'By clicking OK you agree that any chat message that is sent and received will be uncensered and your chat messages with blacklisted words will not be shown to other users that have chat filter ON. The meiOS development team is not responsible for any chat messages that are uncenserd and will take no action if you are punished. The consumer of the "product" is still subject to New York, And United States laws and the current region of the "user". The "user" must be over the age of 18 to turn this "filter" off.| NOTE: Regardless of the chat filter status, illegal items and activities will be filtered. |  Thank you, meiOS development team',
      icon: "warning",
      buttons: true,
      dangerMode: true,
    })
      .then((willDelete) => {
        if (willDelete) {
          swal("Chat filter disabled. The meiOS dev team will not take action if you are punished and cannot be blamed for any actions taken against you. | NOTE: Regardless of the chat filter status, illegal items and activities will be filtered. |", {
            icon: "info",
          });
          //document.getElementById('chatDisclaimer').innerHTML = 'By you clicking OK you agree that any chat message that is sent and received will be uncensered and your chat <br>messages with blacklisted words will not be shown to other users that have chat filter ON. The meiOS development team is not <br>responsible for any chat messages that are uncenserd and will take no action if you are punished. The consumer of the "product" is still <br>subject to New York, And United States laws and the current region of the "user". The "user" must be over the age of 18 to turn this <br>"filter" off.| NOTE: Regardless of the chat filter status, illegal items and activities will be filtered. |  Thank you, meiOS development team'
          chatFilter = 'false'
        } else {
          swal("Chat filter still on");
        }
      });*/
 // } else {
    swal('Chat filter enabled')
    chatFilter = 'true'
    //document.getElementById('chatDisclaimer').innerHTML = ''
//  }

}
var chatFilter = 'true'
var devName1 = 'kitty';
var devRole1 = 'kittymeow';
var password = "kitty"
var username = "kittymeow"
var debugMode = false
var serverPings = 'true';
var setupNarration = new Audio('meiOS/Audio_Files/setup.mp3');

function startSetupFR() {
  document.getElementById('setup2').innerHTML = 'You can drag this window (and all others) by the blue bar<br><button onclick="startSetup()">Continue -></button>'
}


window.addEventListener("beforeunload", function(e) {
  var confirmationMessage = 'MEI232 os does not save your changes' + ' If you leave before saving, your changes will be lost.';

  (e || window.event).returnValue = confirmationMessage; //Gecko + IE
  return confirmationMessage; //Gecko + Webkit, Safari, Chrome etc.

});
var x = document.getElementById("chrome");
var y = document.getElementById("docs");
var z = document.getElementById("search");
var a = document.getElementById("files");
var b = document.getElementById("settings");
var c = document.getElementById("textViewer");
var d = document.getElementById("appStore");
var e = document.getElementById('lolbeans')
var f = document.getElementById('systemInformation')
var top_bar = document.getElementById('top-bar');
var dock_bar = document.getElementById('dock-container');
var setup = document.getElementById('setupApp')
var notification = document.getElementById('notification')
var news = document.getElementById('news')
news.style.display = 'none'

notification.style.display = 'none'
function notif(message, app) {
  notification.style.display = 'block'
  document.getElementById('notifText').innerHTML = '<button onclick="open(\' + app + \')">' + message + '</button>'

}
function setCookie(cname, cvalue, exdays) {
  const d = new Date();
  d.setTime(d.getTime() + (exdays * 24 * 60 * 60 * 1000));
  let expires = "expires=" + d.toUTCString();
  document.cookie = cname + "=" + cvalue + ";" + expires + ";path=/";
}

function getCookie(cname) {
  let name = cname + "=";
  let ca = document.cookie.split(';');
  for (let i = 0; i < ca.length; i++) {
    let c = ca[i];
    while (c.charAt(0) == ' ') {
      c = c.substring(1);
    }
    if (c.indexOf(name) == 0) {
      return c.substring(name.length, c.length);
    }
  }
  return "";
}
/*function checkCookie() {
  let pass = localStorage.getItem("passwordInfo");
  if (pass != "") {
    
    username = localStorage.getItem('usrname')
    password = pass
    f.style.display = 'block'
  top_bar.style.display = "block"
dock_bar.style.display = "block";
    setup.style.display = 'none'
  } else {
    setTimeout(startSetup, 2000)
  }
}
checkCookie()
function checkCookieBackground() {
  let newBackground = localStorage.getItem("backgroundUrl");
  if (newBackground != "") {
    backgroundPic = newBackground;
    document.body.style.backgroundRepeat =  'no-repeat'
    document.body.style.backgroundImage = "url('" + backgroundPic + "')";
    document.body.style.backgroundSize = "cover"
  } else {
    setTimeout(startSetup, 2000)
  }
}
checkCookieBackground()*/
/*backgroundPic = newBackground;
    document.body.style.backgroundRepeat =  'no-repeat'
    document.body.style.backgroundImage = "url('" + backgroundPic + "')";
    document.body.style.backgroundSize = "cover"*/

document.body.style.backgroundImage = "url('meiOS/assets/background/mei232os2-1.6.png')";
document.body.style.backgroundRepeat = 'no-repeat'
document.body.style.backgroundSize = "cover"
backgroundPic = 'meiOS/assets/background/mei232os2-1.6.png'

var lolbeansFullscreened = false
var availableHeight = window.screen.availHeight
var availableWidth = window.screen.availWidth
function closeAllOld() {
  e.style.display = "none"
  b.style.display = "none";
  x.style.display = "none";
  y.style.display = "none";
  z.style.display = "none";
  a.style.display = "none";
  c.style.display = "none";
  d.style.display = "none";
  f.style.display = "none"
  news.style.display = 'non'
}
closeAllOld()
computerOff = false
function shutdown() {
  /*if(debugMode == false){
  swal('Error Occured', 'This feature is being repaired currently, expect this done in 1-2 days.', "error")
  }else{*/
  computerOff = true;
  top_bar.style.display = "none"
  dock_bar.style.display = "none";
  f.style.display = "none"
  closeAllOld()
  document.body.style.backgroundImage = "url('meiOS/assets/background/blackbackground.jpeg')";
  document.body.style.backgroundRepeat = 'no-repeat'
  document.body.style.backgroundSize = "cover"
  //}
}



let theTex2 = new SpeechSynthesisUtterance("Welcome, please enter your name!");

top_bar.style.display = "none"
dock_bar.style.display = "none";
f.style.display = "none"
function showTOS() {
  setup.style.display = 'block'
  document.getElementById('setup1').innerHTML = '<button onclick="setup.style.display=\'none\'">close</button> '
  document.getElementById('setup2').innerHTML = '<iframe src="meiOS/documents/eula2.html" height="400" width="400" /> '
}
function showEULA() {
  setup.style.display = 'block'
  document.getElementById('setup1').innerHTML = '<button onclick="setup.style.display=\'none\'">close</button> '
  document.getElementById('setup2').innerHTML = '<iframe src="meiOS/documents/eula.html" height="400" width="400" /> '
}
function startSetup() {
  document.getElementById('setup1').innerHTML = 'Please read this Terms of Service in its entirety, if you do not agree, do not use this product.<br> <button style="text-align: center;" onclick="startSetuptwo()">I agree to the ToS</button> <br> <i style="color: grey; font-size: 10px;">Can\'t see the ToS? <a href="meiOS/documents/eula2.html">This</a> link should work</i> '
  document.getElementById('setup2').innerHTML = '<iframe src="meiOS/documents/eula2.html" height="400" width="400" /> '
}
function startSetuptwo() {
  document.getElementById('setup1').innerHTML = 'Lets start with some basic information:'
  document.getElementById('setup2').innerHTML = '<form onsubmit="javascript:setupP2()"><input id="nameField" type="text" placeholder="Please enter your name"></input><button onclick="setupP2">Next ➡️</button></form>'

  window.speechSynthesis.speak(theTex2);
}
function developer(devName, devRole) {
  document.getElementById('sysInfo0').innerHTML = '<button onclick="developer2()">General</button><button onclick="showCredits()">Credit</button><button onclick="showSupport()">Support/Feedback</button>'
  /* */

  document.getElementById('sysInfo1').innerHTML = 'MEI232os-2 version: ' + version
  document.getElementById('sysInfo2').innerHTML = navigator.deviceMemory + 'gb RAM <br>' + '4b MEI232os storage <br><br><b>Official MeiTheCat studios developer/staff member<br></b>' + devName + '<br><hr>' + devRole;
  eval('devName1 = devName;')
  eval('devRole1 = devRole;')
  eval('debugMode = true')
  document.getElementById('setup1').innerHTML = 'Entering Developer Mode...<br>Debug Mode is automatically enabled<br>in dev mode'
  document.getElementById('setup2').innerHTML = '<img src="meiOS/assets/setup/installing_mei232os-2.gif" height="100" width="100">'
  developer2()
}
function developer2() {
  document.getElementById('sysInfo1').innerHTML = 'meiOS version: ' + version + '<br>meiOS series 2'
  document.getElementById('sysInfo2').innerHTML = navigator.deviceMemory + 'gb RAM <br>' + '4b MEI232os storage <br><br><b>Official MeiTheCat studios member<br></b>' + devName1 + '<br><hr>' + devRole1;
}

function setupP2() {
  delete username;
  eval('username = document.getElementById(\'nameField\').value');
  document.getElementById('setup1').innerHTML = 'Ok, hello ' + username + '. Lets set a pin!'
  let theTex3 = new SpeechSynthesisUtterance("Welcome " + username + ', lets set a pin!');
  window.speechSynthesis.speak(theTex3);
  document.getElementById('setup2').innerHTML = '<form onsubmit="javascript:askP2A()"><input id="pinField" type="password" placeholder="Create a pin" value=""></input><button onclick="askP2A">Next ➡️</button></form>'
  //localStorage.setItem('usrname', username)
  //var setup3Narration = new Audio('Audio_Files/setup3.mp3');
  //setup3Narration.play();
}
function askP2A(){
  delete password;
  password = document.getElementById('pinField').value
   document.getElementById('setup1').innerHTML = 'Ok ' + username + '.'
  document.getElementById('setup2').innerHTML = 'Would you like to customize your meiOS experience?<br><button onclick="setupP2A()">Yes</button><button onclick="meiosaccountprompt()">No, take me to the action</button>'
}
function meiosaccountprompt(){
  document.getElementById('setup1').innerHTML = 'Would you like to login with your meiOS account?'
  document.getElementById('setup2').innerHTML = '<button onclick="loginMeiOS()">Yes</button><button onclick="setupP3()">No</button>'
}
function loginMeiOS(){
  document.getElementById('setup1').innerHTML = 'Login with your meiOS account.'
  document.getElementById('setup2').innerHTML = '<form action="#" onsubmit="javascript:loginMeiOS2();return false;"><input type="text" id="meiosusername" placeholder="Username" /><input type="password" id="meiOSpassword" placeholder="Password" /><button onclick="meiosaccountprompt()">Cancel</button><button onclick="loginMeiOS2()">Login</button</form>'
}
function loginMeiOS2(){
  var meiOSusername = document.getElementById('meiosusername').value
  var meiOSpass = document.getElementById('meiOSpassword').value
  
  var meowx6969 = document.createElement('script');
meowx6969.src = 'https://meiosaccountlist.w3spaces.com/scripts.js';
document.body.appendChild(meowx6969);
 
  
  

}


function setupP2A(){
  
  document.getElementById('setup1').innerHTML = 'Ok ' + username + '. Lets set a background! When your done, click NEXT. You can change it later.'
  document.getElementById('setup2').innerHTML = '<a href="javascript:changeBackground1(\'1.6\')"><img src="meiOS/assets/background/mei232os2-1.6.png" height="50" width="50"></a><a href="javascript:changeBackground1(\'defaultNew\')"><img src="meiOS/assets/background/mei232os2-1.5.png" height="50" width="50"></a><a href="javascript:changeBackground1(\'meibackground\')"><img src="meiOS/assets/background/meibackground.jpeg" height="50" width="50"></a><a href="javascript:changeBackground1(\'duck\')"><img src="meiOS/assets/background/BingWallpaper.jpg" height="50" width="50"></a><a href="javascript:changeBackground1(\'default\')"><img src="meiOS/assets/background/mei232os2-1.4.140.png" height="50" width="50"></a><br><a href="javascript:changeBackground1(\'defaultOld\')"><img src="https://uhdwallpapers.org/uploads/converted/20/06/25/macos-big-sur-wwdc-2560x1440_785884-mm-90.jpg" height="50" width="50"></a><a href="javascript:changeBackground1(\'helen1\')"><img src="meiOS/assets/background/mei232os-helen.png" height="50" width="50" title="By: Helen"></a><br><a href="javascript:changeBackgroundCustom()">Upload Your Own</a><br><button onclick="setupP2B()">Next -></button>'
}
function setupP2B(){
  document.getElementById('setup1').innerHTML = 'Ok ' + username + '. Good Choice! Now, lets customize how the text looks! You can change it later'
  document.getElementById('setup2').innerHTML = '<form onclick="javascript:previewChanges()"><label for="font">Font Size</label><input name="font" id="font-size" type="text" value="16px" placeholder="Font size" /><label for="color">Text Color</label><input name="color" id="text-color" type="text" value="black" /></input></form><br><button onclick="meiosaccountprompt(); preveiwChanges()">Next -></button><br><button onclick="previewChanges()">Preview</button>'
}
function previewChanges(){
  document.getElementById('allHtml').style.fontSize = document.getElementById('font-size').value
  document.getElementById('allHtml').style.color = document.getElementById('text-color').value
}
function setupP3() {
  
  document.getElementById('setup1').innerHTML = 'Installing MEI232os-2...'
  document.getElementById('setup2').innerHTML = '<img src="/meiOS/assets/setup/installing_mei232os-2.gif" height="100" width="100">'
  
    var chatName = username
    document.getElementById('input').placeholder = chatName
    var userRank = ''
  

showMeiOS()
  //var setup4Narration = new Audio('Audio_Files/setup4.mp3');
  //setup4Narration.play();
  let theTex3 = new SpeechSynthesisUtterance("Welcome to meiOS");
  window.speechSynthesis.speak(theTex3);
  checkAccount()
  // localStorage.setItem('passwordInfo', password)
  
}
function saySomething() {
  var nuggets = prompt('What to say?')
  let whatToSay = new SpeechSynthesisUtterance(nuggets);
  window.speechSynthesis.speak(whatToSay);
}
function saySomethingTroll(whatsay) {
  let whatToSay = new SpeechSynthesisUtterance(whatsay);
  window.speechSynthesis.speak(whatToSay);
}
function showVersion() {
  document.getElementById('sysInfo1').innerHTML = 'meiOS version: ' + version + '<br>meiOS series 2'
  document.getElementById('sysInfo2').innerHTML = navigator.deviceMemory + 'gb RAM <br>' + '4b MEI232os storage <br> Storage: ' + numberOfFiles + '/5 files <a href="javascript:showVersion()">refresh</a>'
}
showVersion()
function finishSetup() {
  document.onclick = hideMenu;
  document.oncontextmenu = rightClick;
  f.style.display = 'block'
  top_bar.style.display = "block"
  dock_bar.style.display = "block";
  document.getElementById('setup1').innerHTML = 'Finished setting up!'
  document.getElementById('setup2').innerHTML = '<button onclick="setup.style.display = \'none\'">close</button>'
  let theTex3 = new SpeechSynthesisUtterance("Current version is: " + version);
  window.speechSynthesis.speak(theTex3);
}
var form = document.getElementById("chromeSearch");
var source = document.getElementById('chrome2').src
function changeSrc() {

  form.value = source;
}
function proccessChrome(theSearch) {

  var theSearch = document.getElementById('chromeSearch').value

  if (theSearch.includes('//')) {
    if (chromeFullscreened == true) {

      setTimeout(function() {
        document.getElementById('chrome1').innerHTML = 'Error Occured<br><br><br><br><br><br><br><br><br><br><br><br><br><br>'
        document.getElementById('chrome1').innerHTML = '<iframe id="chrome2" src="' + theSearch + '" height="' + window.screen.availHeight + '" width="' + window.screen.availWidth + '"></iframe>'
        document.getElementById("chrome").style.cursor = "default";
      }, 2000);
      document.getElementById("chrome").style.cursor = "wait";
      document.getElementById('chrome1').innerHTML = '<iframe id="chrome2" src="meiOS/documents/pleasewait.html" onLoad="changeSrc()" height="' + window.screen.availHeight + '" width="' + window.screen.availWidth + '"></iframe>'
    } else {
      var siteStatus = true
      document.getElementById('chrome2').onLoad = function() {
        var siteStatus = false
      }

      setTimeout(function() {
        document.getElementById('chrome1').innerHTML = 'Error Occured<br><br><br><br><br><br><br><br><br><br><br><br><br><br>'
        if (siteStatus == false) {
          document.getElementById('chrome1').innerHTML = '<iframe id="chrome2" src="meiOS/documents/error.html" height="800" width="1000"></iframe>'

        } else {
          document.getElementById('chrome1').innerHTML = '<iframe id="chrome2" onLoad="changeSrc()" src="' + theSearch + '" height="800" width="1000"></iframe>'
        }

        document.getElementById("chrome").style.cursor = "default";
      }, 2000);
      document.getElementById("chrome").style.cursor = "wait";
      document.getElementById('chrome1').innerHTML = '<iframe id="chrome2" src="meiOS/documents/pleasewait.html" height="800" width="1000"></iframe>'
    }
  } else if (theSearch == 'meios:home') {
    if (chromeFullscreened == false) {
      document.getElementById('chrome1').innerHTML = '<iframe id="chrome2" onLoad="changeSrc()" src="meiOS/documents/webbrowserhome.html" height="800" width="1000"></iframe>'
    } else {
      document.getElementById('chrome1').innerHTML = `<iframe id="chrome2" onLoad="changeSrc()" src="meiOS/documents/webbrowserhome.html" height="${window.screen.availHeight}" width="${window.screen.availWidth}"></iframe>`
    }
  } else {
    if (chromeFullscreened == true) {
      setTimeout(function() {
        document.getElementById('chrome1').innerHTML = 'Error Occured<br><br><br><br><br><br><br><br><br><br><br><br><br><br>'

        document.getElementById('chrome1').innerHTML = '<iframe id="chrome2" src="https://www.bing.com/search?q=' + theSearch + '&PC=U316&FORM=CHROMN" height="' + window.screen.availHeight + '" width="' + window.screen.availWidth + '"></iframe>'
        document.getElementById("chrome").style.cursor = "default";
      }, 2000);
      document.getElementById("chrome").style.cursor = "wait";
      document.getElementById('chrome1').innerHTML = '<iframe id="chrome2" onLoad="changeSrc()" src="meiOS/documents/pleasewait.html" height="' + window.screen.availHeight + '" width="' + window.screen.availWidth + '"></iframe>'
    } else {
      setTimeout(function() {
        document.getElementById('chrome1').innerHTML = 'Error Occured<br><br><br><br><br><br><br><br><br><br><br><br><br><br>'
        document.getElementById('chrome1').innerHTML = '<iframe id="chrome2" src="https://www.bing.com/search?q=' + theSearch + '&PC=U316&FORM=CHROMN" onLoad="changeSrc()" height="800" width="1000"></iframe>'
        document.getElementById("chrome").style.cursor = "default";
      }, 2000);
      document.getElementById("chrome").style.cursor = "wait";
      document.getElementById('chrome1').innerHTML = '<iframe id="chrome2" src="meiOS/documents/pleasewait.html" height="800" width="1000"></iframe>'
    }
  }
}
function startUp() {
  document.getElementById('meioslogo').innerHTML = 'm'
  /*computerOff = false
  setup.style.display = 'block'
  document.getElementById('setup1').innerHTML = 'Starting Up...'
  document.getElementById('setup2').innerHTML = ''*/
  setTimeout(startUpa1, 500)

  setTimeout(startUp2, 12000)
  computerOff = false
}
function startUpa1() {
  document.getElementById('meioslogo').innerHTML = 'me'
  setTimeout(startUpa2, 500)
}
function startUpa2() {
  document.getElementById('meioslogo').innerHTML = 'mei'
  setTimeout(startUpa3, 500)
}
function startUpa3() {
  document.getElementById('meioslogo').innerHTML = 'meiO'
  setTimeout(startUpa4, 500)
}
function startUpa4() {
  document.getElementById('meioslogo').innerHTML = 'meiOS'
  setTimeout(startUpa5, 500)
}
function startUpa5() {
 //document.getElementById('meioslogo').innerHTML = 'meiOS <br> <i id="blink" style="font-size: 15px; color: grey">Loading...</i>'
  document.getElementById('meioslogo').innerHTML = 'meiOS <br> <img src="meiOS/assets/bootingUp.gif" height="30" width="50" />'
  
}

function startUp2(changeIfAny) {

  setup.style.display = 'block'
  document.getElementById('meioslogo').innerHTML = ''
  if (changeIfAny == true) {
    closeAllOld()
    top_bar.style.display = "none"

    dock_bar.style.display = "none";
    setup.style.display = 'block'
    document.getElementById('setup1').innerHTML = username
    document.getElementById('setup2').innerHTML = '<form onsubmit="javascript:startUp3(true)"><input type="password" id="passInput" placeholder="Enter your pin"></input><button onclick="startUp3(true)">-></button></form>'
  } else {
    closeAllOld()
    d.style.display = "none"
    document.getElementById('setup1').innerHTML = 'Hello ' + username + ', please login:'
    document.getElementById('setup2').innerHTML = '<form onsubmit="javascript:startUp3()"><input type="password" id="passInput" placeholder="Enter your pin"></input><button onclick="startUp3()">-></button></form>'
  }
}
function startUp3(change) {
  if (change == true) {
    var tempPass = document.getElementById('passInput').value
    if (tempPass == password) {
      document.getElementById('setup1').innerHTML = 'Loading..'

      document.getElementById('setup2').innerHTML = 'Please wait'
      setTimeout(showTopBar, 900)
      setTimeout(showDock, 1000)

    } else {

      document.getElementById('setup1').innerHTML = '!'
      setTimeout(incorrectPasscode, 200)
      document.getElementById('setup2').innerHTML = '<form onsubmit="javascript:startUp3(true)"><input type="password" id="passInput" placeholder="Try again!"></input></form>'
    }


  } else {
    var tempPass = document.getElementById('passInput').value
    if (tempPass == password) {
      document.getElementById('setup1').innerHTML = 'Starting...'

      document.getElementById('setup2').innerHTML = 'Please Wait'
      setTimeout(showTopBar, 3000)
      setTimeout(showDock, 4000)

      computerOff = false
      document.body.style.backgroundImage = "url('" + backgroundPic + "')";
      document.body.style.backgroundRepeat = 'no-repeat'
      document.body.style.backgroundSize = "cover"
      let theTex4 = new SpeechSynthesisUtterance("Welcome back " + username + '. Current meiOS information: version: ' + version + '');
      window.speechSynthesis.speak(theTex4);
    } else if (tempPass == 'terminal') {
      /*document.getElementById('setup1').innerHTML = 'Starting...'
      
      document.getElementById('setup2').innerHTML = 'Booting into ${username} javascript.lang.func.tempPass(null)'
      setTimeout(showTopBar, 3000)
      setTimeout(showDock, 4000)
    
      computerOff = false
      document.body.style.backgroundImage = "url('" + backgroundPic + "')";
        document.body.style.backgroundRepeat =  'no-repeat'
        document.body.style.backgroundSize = "cover"
      */
      document.getElementById('setup1').innerHTML = '<code>Booting into <b>terminal</b></code>'

      document.getElementById('setup2').innerHTML = '<code>beep boop</code>'
      setTimeout(showTerminal, 1000)
    } else {

      document.getElementById('setup1').innerHTML = '!'
      setTimeout(incorrectPasscode, 200)
      document.getElementById('setup2').innerHTML = '<form onsubmit="javascript:startUp3()"><input type="password" id="passInput" placeholder="Try again!"></input></form>'
    }
  }
}


function showTerminal() {
  d.style.display = 'block'
  document.getElementById('setup1').innerHTML = '<code>You are now in <b>terminal</b> mode</code>'

  document.getElementById('setup2').innerHTML = '<code><button onclick="startUp2()">exit</button> terminal mode</code>'

}
function incorrectPasscode() {
  document.getElementById('setup1').innerHTML = '!!'
  setTimeout(incorrectPasscode2, 200)
}
function incorrectPasscode2() {
  document.getElementById('setup1').innerHTML = '!!!'
  setTimeout(incorrectPasscode3, 500)
}
function incorrectPasscode3() {
  document.getElementById('setup1').innerHTML = 'Incorrect Password, try again'
}
function showTopBar() {
  top_bar.style.display = "block"
}
function showDock() {
  dock_bar.style.display = "block";
  setup.style.display = 'none'
}
var chromeFullscreened = false
function fullscreen(wahtthe) {
  if (wahtthe == 'chrome') {
    if (chromeFullscreened == false) {
      chromeFullscreened = true
      document.getElementById('chrome2').height = window.screen.availHeight
      document.getElementById('chrome2').width = window.screen.availWidth
    } else {

      chromeFullscreened = false
      document.getElementById('chrome2').height = 800
      document.getElementById('chrome2').width = 1000
    }
  } else if (wahtthe == 'lolbeans') {
    if (lolbeansFullscreened == false) {
      lolbeansFullscreened = true
      document.getElementById('lolbeansthingy1').width = window.screen.availWidth
      document.getElementById('lolbeansthingy1').height = window.screen.availHeight
    } else {
      lolbeansFullscreened = false
      document.getElementById('lolbeansthingy1').height = 500
      document.getElementById('lolbeansthingy1').width = 500
    }
  }
}
function closeAll() {
  close('search')
  close('chrome')
  close('docs')
  close('files')
  close('settings')
  close('txtViewer')
  close('store')
  close('lolbeans')
  close('sysInfo')
  close('news')
}
closeAllOld()
dragElement(e)
dragElement(a);
dragElement(b);
dragElement(c);
dragElement(d);
dragElement(f)
dragElement(setup)
dragElement(news)
// Make the DIV element draggable:
dragElement(document.getElementById("chrome"));

function dragElement(elmnt) {
  var pos1 = 0, pos2 = 0, pos3 = 0, pos4 = 0;
  if (document.getElementById(elmnt.id + "header")) {
    // if present, the header is where you move the DIV from:
    document.getElementById(elmnt.id + "header").onmousedown = dragMouseDown;
  } else {
    // otherwise, move the DIV from anywhere inside the DIV:
    elmnt.onmousedown = dragMouseDown;
  }

  function dragMouseDown(e) {
    e = e || window.event;
    e.preventDefault();
    // get the mouse cursor position at startup:
    pos3 = e.clientX;
    pos4 = e.clientY;
    document.onmouseup = closeDragElement;
    // call a function whenever the cursor moves:
    document.onmousemove = elementDrag;
  }

  function elementDrag(e) {
    e = e || window.event;
    e.preventDefault();
    // calculate the new cursor position:
    pos1 = pos3 - e.clientX;
    pos2 = pos4 - e.clientY;
    pos3 = e.clientX;
    pos4 = e.clientY;
    // set the element's new position:
    elmnt.style.top = (elmnt.offsetTop - pos2) + "px";
    elmnt.style.left = (elmnt.offsetLeft - pos1) + "px";
  }

  function closeDragElement() {
    // stop moving when mouse button is released:
    document.onmouseup = null;
    document.onmousemove = null;
  }
}

function showScript() {
  open('txtViewer')
  document.getElementById('files1').innerHTML = 'meios://system/config <a href="javascript:changeDirectory(\'system\')">^</a>'
  document.getElementById('files2').innerHTML = '<button onclick="sysFile(\'version\')">version.js</button><br><button onclick="sysFile(\'debugMode\')">debugMode.opt</button><br><button onclick="sysFile(\'pingServer\')">pingServer.js</button>'
  //<button onclick="systemFile(\'menu-bar\')">menu-bar.js</button>
}

function showChrome(whatlink) {
  open('chrome')
  document.getElementById('chrome1').innerHTML = '<iframe id="chrome2" src="' + whatlink + '" width="1000" height="800">'
}

function openBrowserHome() {
  window.open('meiOS/documents/webbrowserhome.html')
}



function showCredits() {
  document.getElementById('sysInfo1').innerHTML = 'Made and created by: <br> Thomas Carr<br>(some) Backgroud Pictures: <br>Helen Carr<br><b>Moderation team:</b><br><br>Lead Mod:<br> Spoot'
  document.getElementById('sysInfo2').innerHTML = 'MeiTheCat (Ⓒ 2022) Studios'
}

function showSupport() {
  document.getElementById('sysInfo1').innerHTML = '<a href="javascript:showChrome(\'https://docs.google.com/forms/d/e/1FAIpQLSfY0h-xdmvD0ZGJ-qdnoo_95LTLKJOgXq8c6gW7usHwJIFViw/viewform?embedded=true\')">Submit Feedback</a>'
  document.getElementById('sysInfo2').innerHTML = 'Join the <a href="javascript:openDiscord()">Discord</a><br><a href="mailto:carrt9929@gmail.com">Email Me</a>'
}
function openDiscord() {
  window.open('https://discord.gg/EdqchyMnJN')
}
function lolbeansdim() {

  var ebc = document.getElementById("lolbeansthingy").clientHeight
  var fbc = document.getElementById("lolbeansthingy").clientWidth
  var newHeight = prompt('New height:', ebc)
  var newWidth = prompt('New width:', fbc)
  document.getElementById("lolbeansthingy").innerHTML = '<iframe id="lolbeansthingy" src="https://lolbeans.io" width=' + newWidth + ' height=' + newHeight + '></iframe>';

}

var minimizedLolbeans = false


//DRAGGABLE DIV
searchOpen = false
dragElement(document.getElementById("docs"));

document.addEventListener('keydown', logKey);

function logKey(e) {
  console.log(e.code)
  if (computerOff == true) {
    startUp()
  } else {
    if (e.code == 'F2') {
      if (searchOpen == true) {
        z.style.display = 'none'
        searchOpen = false


      } else {
        searchOpen = true
        open('search');
      }
    } else if (e.code == 'ControlRight') {
      if (searchOpen == true) {
        z.style.display = 'none'
        searchOpen = false


      } else {
        searchOpen = true
        open('search');
      }
    }
  }

}



/*function deleteFile(file){
  if(file == 1){
    delete file1Name
    delete file1Content
    if(file2Name == undefined){
      
    }else{
      file1Name = file2Name
      file1Content = file2Content
      delete file2Name
      delete file2Content
      document.getElementById('file1').innerHTML = '<button onclick="displayFile(1)"> ' + file1Name + '</button><a href="javascript:editFile(1)">Edit</a>'
    }
  }
}*/

var numberOfFiles = 0
document.getElementById('sysInfo2').innerHTML = navigator.deviceMemory + 'gb RAM <br>' + '4b MEI232os storage <br> Storage: ' + numberOfFiles + '/5 files <a href="javascript:showVersion()">refresh</a>'
function promalert() {
  // A prompt dialog example
  alertify.prompt("Please enter your email to proceed!", function(e, useremail) {

    if (e) {
      alertify.alert("You entered following email address:" + useremail);
    } else {
      alertify.alert("Operation Cancelled!");
    }
  }, "Email here");
}



function hideMenu() {
  document.getElementById(
    "contextMenu").style.display = "none"
}

function rightClick(e) {
  e.preventDefault();

  if (document.getElementById(
    "contextMenu").style.display == "block")
    hideMenu();
  else {
    var menu = document
      .getElementById("contextMenu")

    menu.style.display = 'block';
    menu.style.left = e.pageX + "px";
    menu.style.top = e.pageY + "px";
  }
}
function pingServer() {

  if (serverPings == 'true') {
    var s = document.createElement('script');
    s.src = 'meiOS/java/server/server.js';
    // s.src = 'https://raw.githubusercontent.com/MEI232/meiOS-server/main/server.js'
    document.body.appendChild(s);
    console.log('Pinged Server')
  } else {
    console.log('Failed to ping MEI232os-2 servers')
    addResult('pingServer', 'Failed to ping server, error: err_blocked_by_user | Extra Info: Do <b>NOT</b> report this error')
  }
}
setInterval(pingServer, 7000)
function download(down) {
  var downloadThis = document.createElement('script');
  downloadThis.src = down;
  document.body.appendChild(downloadThis);
  console.log('Added ' + downloadThis)
}


const consoleInput = document.querySelector(".console-input");
const historyContainer = document.querySelector(".console-history");

function addResult(inputAsString, output) {
  const outputAsString =
    output instanceof Array ? `[${output.join(", ")}]` : output.toString();
  const inputLogElement = document.createElement("div");
  const outputLogElement = document.createElement("div");

  inputLogElement.classList.add("console-input-log");
  outputLogElement.classList.add("console-output-log");

  inputLogElement.textContent = `> ${inputAsString}`;
  outputLogElement.textContent = outputAsString;

  historyContainer.append(inputLogElement, outputLogElement);
}

consoleInput.addEventListener("keyup", (e) => {
  const code = consoleInput.value.trim();

  if (code.length === 0) {
    return;
  }

  if (e.key === "Enter") {
    try {
      addResult(code, eval(code));
    } catch (err) {
      addResult(code, err);
    }

    consoleInput.value = "";
    historyContainer.scrollTop = historyContainer.scrollHeight;
  }
});
function help() {
  setTimeout(help1, 20)
}
function help1() {
  addResult('', 'Simple MEI232os-2 javascript: createFile(); | creates a file | displayFile(number); | Display a file | pingServer(); | Pings server');
}
/* When the user clicks on the button,
toggle between hiding and showing the dropdown content */
function myFunction() {
  document.getElementById("myDropdown").classList.toggle("show");
}

// Close the dropdown menu if the user clicks outside of it
window.onclick = function(event) {
  if (!event.target.matches('.dropbtn')) {
    var dropdowns = document.getElementsByClassName("dropdown-content");
    var i;
    for (i = 0; i < dropdowns.length; i++) {
      var openDropdown = dropdowns[i];
      if (openDropdown.classList.contains('show')) {
        openDropdown.classList.remove('show');
      }
    }
  }
}

function settings(whichSetting) {
  var sgeneral = document.getElementById('generalS')
  var schat = document.getElementById('chatS')
  var slegal = document.getElementById('legalS')
  if (whichSetting == 'general') {
    document.getElementById('background').innerHTML = '<button onclick="changeBackground()">Change Background</button> <br><button onclick="document.documentElement.requestFullscreen()">Go full Screen</button><br><button onclick="saySomething()">Initiate Robot Speech</button><br><button onclick="changeText()">Change text font/color</button><br><button onclick="softwareUpdate()">Software updates</button>'
    document.getElementById('generalS').innerHTML = '<button id=generalS onclick="settings(\'h\')">General</button>'
    document.getElementById('chatS').innerHTML = '<button id=chatS onclick="settings(\'chat\')">Chat</button>'
    document.getElementById('legalS').innerHTML = '<button id=legalS onclick="settings(\'legal\')">Legal</button>'
    document.getElementById('passwordS').innerHTML = '<button id=passwordS onclick="settings(\'pin\')">Password</button>'
  } else if (whichSetting == 'chat') {
    if(warning > 0){
    document.getElementById('background').innerHTML = '<button onclick="chatFilterChange()">Turn on/off chat filter [DISABLED]</button><br><button onclick="changePfp()">Change User Profile</button><br><button onclick="changeStatusEffect()">Change Status</button><br><b>meiOS messages</b><hr><button onclick="showMeiOSMessage()">⚠️ meiOS message ⚠️</button>'
    document.getElementById('generalS').innerHTML = '<button id=generalS onclick="settings(\'general\')">General</button>'
    document.getElementById('chatS').innerHTML = '<button id=chatS onclick="settings(\'h\')">Chat</button>'
    document.getElementById('legalS').innerHTML = '<button id=legalS onclick="settings(\'legal\')">Legal</button>'
    document.getElementById('passwordS').innerHTML = '<button id=passwordS onclick="settings(\'pin\')">Password</button>'
    }else {
      document.getElementById('background').innerHTML = '<button onclick="chatFilterChange()">Turn on/off chat filter [DISABLED]</button><br><button onclick="changePfp()">Change User Profile</button><br><button onclick="changeStatusEffect()">Change Status</button>'
    document.getElementById('generalS').innerHTML = '<button id=generalS onclick="settings(\'general\')">General</button>'
    document.getElementById('chatS').innerHTML = '<button id=chatS onclick="settings(\'h\')">Chat</button>'
    document.getElementById('legalS').innerHTML = '<button id=legalS onclick="settings(\'legal\')">Legal</button>'
    document.getElementById('passwordS').innerHTML = '<button id=passwordS onclick="settings(\'pin\')">Password</button>'
    }
  } else if (whichSetting == 'legal') {
    document.getElementById('background').innerHTML = '<button onclick="showTOS()">Terms Of Service</button><br><button onclick="showEULA()">End User License Agreement</button>'
document.getElementById('generalS').innerHTML = '<button id=generalS onclick="settings(\'general\')">General</button>'
    document.getElementById('chatS').innerHTML = '<button id=chatS onclick="settings(\'chat\')">Chat</button>'
    document.getElementById('legalS').innerHTML = '<button id=legalS onclick="settings(\'h\')">Legal</button>'
  }else if(whichSetting == 'pin'){
    document.getElementById('background').innerHTML = '<form onsubmit="checkPin12();return false"><input type="password" placeholder="Enter your pin to continue" id="passwordSetting" /></form>'
    
  } else if (whichSetting == 'legal') {
    document.getElementById('background').innerHTML = '<button onclick="showTOS()">Terms Of Service</button><br><button onclick="showEULA()">End User License Agreement</button>'
document.getElementById('generalS').innerHTML = '<button id=generalS onclick="settings(\'general\')">General</button>'
    document.getElementById('chatS').innerHTML = '<button id=chatS onclick="settings(\'chat\')">Chat</button>'
    document.getElementById('legalS').innerHTML = '<button id=legalS onclick="settings(\'h\')">Legal</button>'
    document.getElementById('passwordS').innerHTML = '<button id=passwordS onclick="settings(\'pin\')">Password</button>'
  } else if (whichSetting == 'h') {
    document.getElementById('background').innerHTML = ''
    document.getElementById('generalS').innerHTML = '<button id=generalS onclick="settings(\'general\')">General</button>'
    document.getElementById('chatS').innerHTML = '<button id=chatS onclick="settings(\'chat\')">Chat</button>'
    document.getElementById('legalS').innerHTML = '<button id=legalS onclick="settings(\'legal\')">Legal</button>'
    document.getElementById('passwordS').innerHTML = '<button id=passwordS onclick="settings(\'pin\')">Password</button>'
  }
}
function changePin(){
  var newPin = prompt('Enter the new pin:', password)
  if(confirm('Are you sure you want to change your pin?')){
  password = newPin
  }
}
function checkPin12(){
  var thePasswordPin = document.getElementById('passwordSetting').value
  if(thePasswordPin == password){
  document.getElementById('background').innerHTML = '<button onclick="changePin()">Change Pin</button><br>'
    document.getElementById('generalS').innerHTML = '<button id=generalS onclick="settings(\'general\')">General</button>'
    document.getElementById('chatS').innerHTML = '<button id=chatS onclick="settings(\'chat\')">Chat</button>'
    document.getElementById('legalS').innerHTML = '<button id=legalS onclick="settings(\'legal\')">Legal</button>'
    document.getElementById('passwordS').innerHTML = '<button id=passwordS onclick="settings(\'h\')">Password</button>'
  }
}

function showHelp(helpwhat){
  open('txtViewer')
  if(helpwhat == 1){
    
    document.getElementById('theTextTitle').innerHTML = 'How to make a file'
    document.getElementById('theText').innerHTML = 'Hover over "OS", click "New File..."'
  }else if(helpwhat == 2){
    document.getElementById('theTextTitle').innerHTML = 'How to edit OS files'
    document.getElementById('theText').innerHTML = '(Outside of meiOS) Go to the meiOS system folder. <br>Go to the directory: meiOS/java, there you may upload those files to replit and edit them. Have Fun'
  }else if(helpwhat == 3){
    document.getElementById('theTextTitle').innerHTML = 'Whats new in meiOS'
    document.getElementById('theText').innerHTML = 'New in meiOS: <li>New setup options!</li><li>Made buttons look better</li><li>Added a help menu</li><li>Change the font size and color during setup</li><li>Shows real system files in setup</li><li>Adds icons to files and folder</li><li>Changed the names in the top bar</li><li>Ability to change your password</li>'
  }
}

setInterval(() => {
document.getElementById('chrome').onclick = changeTitle('chrome')
  document.getElementById('docs').onclick = changeTitle('chat')
  a.onclick = changeTitle('files')
  b.onclick = changeTitle('settings')
  d.onclick = changeTitle('terminal')
  e.onclick = changeTitle('lolbeans')
  if(x.style.display == 'none' && y.style.display == 'none' && a.style.display == 'none' && b.style.display == 'none' && d.style.display == 'none' && e.style.display == 'none') {
    changeTitle('meiOS')
  }
  
}, 500)

function changeTitle(meowcat){
  if(meowcat == 'chrome'){
    if(x.style.display == 'block'){
    document.getElementById('appTitle').innerHTML = '<b>meiOS search</b>'
    document.getElementById('appTitleDrop').innerHTML = '<a href="javascript:aboutChrome()">About Chrome</a><hr><a href="javascript:showChrome(\'meiOS/documents/webbrowserhome.html\')">Home</a>'
    }
  }else if(meowcat == 'meiOS'){
    document.getElementById('appTitle').innerHTML = '<b>Desktop</b>'
    document.getElementById('appTitleDrop').innerHTML = '<a href="javascript:open(\'sysInfo\')">About OS</a><a href="javascript:startUp2(true)">Lock</a><a href="javascript:shutdown()">Shutdown</a><hr><a href="javascript:open(\'settings\')">System Preferences</a>'
  }else if(meowcat == 'chat'){
    if(y.style.display == 'block'){
    document.getElementById('appTitle').innerHTML = '<b>Chat</b>'
    document.getElementById('appTitleDrop').innerHTML = '<a href="javascript:aboutChat()">About Chat</a><hr><a href="javascript:open(\'sysInfo\')">' + username +'</a><a href="mute()">Mute Self </a>'
    }
  }else if(meowcat == 'files'){
    if(a.style.display == 'block'){
      document.getElementById('appTitle').innerHTML = '<b>Files</b>'
    document.getElementById('appTitleDrop').innerHTML = '<a href="javascript:aboutFiles()">About Files</a><hr><a href="javascript:createFile()">New File...</a><a href="javascript:changeDirectory(\'meiOS\')">meiOS files</a>'
    }
  }else if(meowcat == 'settings'){
    if(b.style.display == 'block'){
      document.getElementById('appTitle').innerHTML = '<b>System Preferences</b>'
    document.getElementById('appTitleDrop').innerHTML = '<a href="javascript:aboutSettings()">About System Preferences</a>'
    }
    }else if(meowcat == 'terminal'){
      if(d.style.display == 'block'){
        document.getElementById('appTitle').innerHTML = '<b>Terminal</b>'
    document.getElementById('appTitleDrop').innerHTML = '<a href="javascript:aboutTerminal()">About Terminal</a>'
      }
  }else if(meowcat == 'lolbeans'){
    if(e.style.display == 'block'){
        document.getElementById('appTitle').innerHTML = '<b>Lolbean</b>'
    document.getElementById('appTitleDrop').innerHTML = '<a href="javascript:aboutLolbeans()" style="color: dark gray;">About Lolbean</a>'
      }
  }
}
function aboutTerminal(){
  open('txtViewer')
  document.getElementById('theTextTitle').innerHTML = 'Terminal'
  document.getElementById('theText').innerHTML = 'Terminal is a application used for running JavaScript on meiOS.<br>Experience with JavaScript recommended<br>version: 1.0'
}
function aboutChrome(){
  open('txtViewer')
  document.getElementById('theTextTitle').innerHTML = 'meiOS browser'
  document.getElementById('theText').innerHTML = 'version 1.0'
}
function aboutChat(){
  open('txtViewer')
  document.getElementById('theTextTitle').innerHTML = 'Chat'
  document.getElementById('theText').innerHTML = 'version 4.8'
}
function aboutFiles(){
  open('txtViewer')
  document.getElementById('theTextTitle').innerHTML = 'Files'
  document.getElementById('theText').innerHTML = 'meiOS file system<br>version: 4.1'
}
function aboutSettings(){
  open('txtViewer')
  document.getElementById('theTextTitle').innerHTML = 'System Preferences (aka settings)'
  document.getElementById('theText').innerHTML = 'version: 7.6'
}
function aboutLolbeans(){
  open('txtViewer')
  document.getElementById('theTextTitle').innerHTML = 'Lolbeans.io'
  document.getElementById('theText').innerHTML = 'Credit: BIG BOSS DOLPHIN<br>version: 2022-06-16 <br> (NOT MADE BY meiOS STAFF TEAM. LOLBEANS IS NOT AFFILIATED WITH meiOS)'
}
setInterval(() => {
  swal('Got a moment?', 'We\'d love to hear your feedback! Hover over Desktop > About OS > Support/Feedback')
}, 600000)


function meiOSmessage(){
  swal('URGENT MESSAGE', 'A system alert has been issued in chat. Please read the message', 'info')
}

function showMeiOSMessage(){
  if(warning == 4){
    swal('meiOS team', 'Hello ' + username + ', you have reached your 4th warning for swearing in chat, this means that for this session, you have been muted. If you keep this up your account will be suspended from meiOS for 7 days. Please follow our EULA (End User Licence Agreement) and ToS (Terms of Service).', 'info')
  }else{
  swal('meiOS team', 'Hello ' + username + ', you have been issued a warning for swearing in chat. If the chat filter detects you swearing or using blacklisted words for 4 times, you will be muted for this session. You are on your ' + warning + ' warning', 'info')
  }
}

function softwareUpdate(){
  document.getElementById('background').innerHTML = 'Checking for Updates...'
  pingServer()
  setTimeout(checkUpdates, 3000)
}