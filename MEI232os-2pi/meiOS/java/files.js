function changeDirectory(dir){
  open('files')
  if(dir == 'system'){
    
  document.getElementById('files1').innerHTML = 'meios://system'
  document.getElementById('files2').innerHTML = '<button onclick="showScript()">Config 📁</button><button onclick="changeDirectory(\'apps\')">applications 📁</button><button onclick="changeDirectory(\'meiOS\')">meiOS 📁</button>'
  }else if(dir == 'apps'){
    document.getElementById('files1').innerHTML = 'meios://system/applications <a href="javascript:changeDirectory(\'system\')">^</a>'
  document.getElementById('files2').innerHTML = '<button onclick="changeDirectory(\'chrome\')">chrome 📁</button><button onclick="changeDirectory(\'lolbean\')">lolbeans 📁</button>'
  }else if(dir == 'chrome'){
    document.getElementById('files1').innerHTML = 'meios://system/applications/chrome <a href="javascript:changeDirectory(\'apps\')">^</a>'
  document.getElementById('files2').innerHTML = '<button onclick="showChrome(\'meiOS/documents/webbrowserhome.html\')">webbrowserhome.html 📄</button><button onclick="showChrome(\'meiOS/documents/pleasewait.html\')">pleasewait.html 📄</button>'
  }else if(dir == 'lolbean'){
    document.getElementById('files1').innerHTML = 'meios://system/applications/lolbean <a href="javascript:changeDirectory(\'apps\')">^</a>'
  document.getElementById('files2').innerHTML = '<button onclick="alert(lolbeansFullscreened)">lolbeansFullscreened.alert.var ⚠️</button><button onclick="showChrome(\'https://lolbeans.io\')">io.lolbeans.com 📄</button>'
  }else if(dir == 'meiOS'){
    
    showMeiOS()
  
  }else if(dir == 'shutdown'){
    document.getElementById('files2').innerHTML = '<button onclick="shutdown()">shutdown.fn</button><button onclick="startUp2(true)">startUp2.true.fn ⚠️</button>'
  }else if(dir == 'meiOS/assets'){
    document.getElementById('files2').innerHTML = '<button onclick="changeDirectory(\'meiOS/assets/background\')">background 📁</button><br><button onclick="changeDirectory(\'meiOS/assets/setup\')">setup 📁</button><br><button onclick="showChrome(\'meiOS/assets/admin.png\')">admin.png 🖼</button><br><button onclick="showChrome(\'meiOS/assets/bootingUp.gif\')">bootingUp.gif 🌅</button><br><button onclick="showChrome(\'meiOS/assets/bootingUpold.gif\')">bootingUpold.gif 🌅</button><br><button onclick="showChrome(\'meiOS/assets/ChromeOpen.png\')">ChromeOpen.png 🖼</button><br><button onclick="showChrome(\'meiOS/assets/error.png\')">error.png 🖼</button>'
    document.getElementById('files1').innerHTML = 'meios://system/meiOS/assets<a href="javascript:showMeiOS()">^</a>'
  }else if(dir == 'meiOS/assets/background'){
    document.getElementById('files2').innerHTML = '<button onclick="showChrome(\'meiOS/assets/background/background.js\')">background.js 👨‍💻</button><br><button onclick="showChrome(\'meiOS/assets/background/BingWallpaper.jpg\')">BingWallpaper.png 🖼</button><br><button onclick="showChrome(\'meiOS/assets/background/blackbackground.jpeg\')">blackbackground.jpeg 🎆</button><br><button onclick="showChrome(\'meiOS/assets/background/mei232os-helen.png\')">mei232os-helen.png 🖼</button><br><button onclick="showChrome(\'meiOS/assets/background/mei232os2-1.4.140.png\')">mei232os2-1.4.140.png 🖼</button><br><button onclick="showChrome(\'meiOS/assets/background/mei232os2-1.5.png\')">mei232os2-1.5.png 🖼</button><br><button onclick="showChrome(\'meiOS/assets/background/mei232os2-1.6.png\')">mei232os2-1.6.png 🖼</button><br><button onclick="showChrome(\'meiOS/assets/background/meibackground.jpeg\')">meibackground.jpeg 🎆</button>'
    document.getElementById('files1').innerHTML = 'meios://system/meiOS/assets/background<a href="javascript:changeDirectory(\'meiOS/assets\')">^</a>'
  }else if(dir == 'meiOS/Audio_Files'){
    document.getElementById('files2').innerHTML = '<button onclick="showChrome(\'meiOS/Audio_Files/chatDing.mp3\')">chatDing.mp3 🔉</button><br><button onclick="showChrome(\'meiOS/Audio_Files/setup.mp3\')">setup.mp3 🔉</button><br><button onclick="showChrome(\'meiOS/Audio_Files/setup2.mp3\')">setup2.mp3 🔉</button><br><button onclick="showChrome(\'meiOS/Audio_Files/setup3.mp3\')">setup3.mp3 🔉</button>'
    document.getElementById('files1').innerHTML = 'meios://system/meiOS/Audio_Files<a href="javascript:showMeiOS()">^</a>'
  }else if(dir == 'meiOS/assets/setup'){
    document.getElementById('files2').innerHTML = '<button onclick="showChrome(\'meiOS/assets/setup/installing_mei232os-2old.gif\')">installing_mei232os-2old.gif 🌅</button><br><button onclick="showChrome(\'meiOS/assets/setup/installing_mei232os-2.gif\')">installing_mei232os-2.gif 🌅</button>'
    document.getElementById('files1').innerHTML = 'meios://system/meiOS/assets/setup<a href="javascript:changeDirectory(\'meiOS/assets\')">^</a>'
  }else if(dir == 'meiOS/documents'){
    document.getElementById('files2').innerHTML = '<button onclick="showChrome(\'meiOS/documents/error.html\')">error.html 📄</button><br><button onclick="showChrome(\'meiOS/documents/eula.html\')">eula.html 📄</button><br><button onclick="showChrome(\'meiOS/documents/eula2.html\')">eula2.html 📄</button><br><button onclick="showChrome(\'meiOS/documents/pleasewait.html\')">pleasewait.html 📄</button><br><button onclick="showChrome(\'meiOS/documents/presentation.html\')">presentation.html 📄</button><br><button onclick="showChrome(\'meiOS/documents/presstyle.css\')">presstyle.css 🎨</button><br><button onclick="showChrome(\'meiOS/documents/reports.html\')">reports.html 📄</button><br><button onclick="showChrome(\'meiOS/documents/reportUser.html\')">reportUser.html 📄</button><br><button onclick="showChrome(\'meiOS/documents/server.html\')">server.html 📄</button><br><button onclick="showChrome(\'meiOS/documents/style.css\')">style.css 🎨</button><br><button onclick="showChrome(\'meiOS/documents/tos.html\')">tos.html 📄</button><br><button onclick="showChrome(\'meiOS/documents/webbrowserhome.html\')">webbrowserhome.html 📄</button>'
    document.getElementById('files1').innerHTML = 'meios://system/meiOS/documents<a href="javascript:showMeiOS()">^</a>'
  }else if(dir == 'meiOS/documents/webbrowser_assets'){
    document.getElementById('files2').innerHTML = '<button onclick="showChrome(\'meiOS/documents/webbrowser_assets/meioscat.png\')">meioscat.png 🖼</button><br><button onclick="showChrome(\'meiOS/documents/webbrowser_assets/meioscustom1.png\')">meioscustom1.png 🖼</button><br><button onclick="showChrome(\'meiOS/documents/webbrowser_assets/meioscustom2.png\')">meioscustom2.png 🖼</button><br><button onclick="showChrome(\'meiOS/documents/webbrowser_assets/meioscut.png\')">meioscut.png 🖼</button><br><button onclick="showChrome(\'meiOS/documents/webbrowser_assets/meiosmenu.png\')">meiosmenu.png 🖼</button><br><button onclick="showChrome(\'meiOS/documents/webbrowser_assets/meiossettings.png\')">meiossettings.png 🖼</button><br><button onclick="showChrome(\'meiOS/documents/webbrowser_assets/meiossettingsmenu.png\')">meiossettingsmenu.png 🖼</button><br><button onclick="showChrome(\'meiOS/documents/webbrowser_assets/searchpic.png\')">searchpic.png 🖼</button>'
    document.getElementById('files1').innerHTML = 'meios://system/meiOS/documents/webbrowser_assets<a href="javascript:showMeiOS()">^</a>'
  }else if(dir == 'meiOS/java'){
    document.getElementById('files2').innerHTML = '<button onclick="changeDirectory(\'meiOS/java/mcode\')">mcode 📁</button><br><button onclick="changeDirectory(\'meiOS/java/server\')">server 📁</button><br><button onclick="showChrome(\'meiOS/java/appManagment.js\')">appManagment.js 👨‍💻</button><br><button onclick="showChrome(\'meiOS/java/chat.js\')">chat.js 👨‍💻</button><br><button onclick="showChrome(\'meiOS/java/connect.js\')">connect.js 👨‍💻</button><br><button onclick="showChrome(\'meiOS/java/error.js\')">error.js 👨‍💻</button><br><button onclick="showChrome(\'meiOS/java/files.js\')">files.js 👨‍💻</button><br><button onclick="showChrome(\'meiOS/java/pfp.js\')">pfp.js 👨‍💻</button><br><button onclick="showChrome(\'meiOS/java/script.js\')">script.js 👨‍💻</button>'
    document.getElementById('files1').innerHTML = 'meios://system/meiOS/java<a href="javascript:showMeiOS()">^</a>'
  }else if(dir == 'meiOS/java/mcode'){
    document.getElementById('files2').innerHTML = '<button onclick="showChrome(\'meiOS/java/mcode/main.css\')">main.css 🎨</button><br><button onclick="showChrome(\'meiOS/java/mcode/main.js\')">main.js 👨‍💻</button>'
    document.getElementById('files1').innerHTML = 'meios://system/meiOS/java/mcode<a href="javascript:changeDirectory(\'meiOS/java\')">^</a>'
  }else if(dir == 'meiOS/java/server'){
    document.getElementById('files2').innerHTML = '<button onclick="showChrome(\'meiOS/java/server/server.js\')">server.js 👨‍💻</button>'
    document.getElementById('files1').innerHTML = 'meios://system/meiOS/java/server<a href="javascript:changeDirectory(\'meiOS/java\')">^</a>'
  }
}

function showMeiOS(){
  document.getElementById('files1').innerHTML = 'meios://system/meiOS<a href="javascript:changeDirectory(\'system\')">^</a>'
   document.getElementById('files2').innerHTML = '<button onclick="changeDirectory(\'meiOS/assets\')">assets 📁</button><br><button onclick="changeDirectory(\'meiOS/Audio_Files\')">Audio_Files 📁</button><br><button onclick="changeDirectory(\'meiOS/documents\')">documents 📁</button><br><button onclick="changeDirectory(\'meiOS/java\')">java 📁</button>'
}

function createFile(){
  if(numberOfFiles == 5){
    swal('Error', 'Out of storage 5/5 files', "error")
     addResult('MEI232os ERROR: OUT_OF_STORAGE', '')
  }else{
  var newFileName = prompt('File Name:')
  var newFileContent = prompt('File Content')
     addResult('Promting File | FILE NO.  ' + numberOfFiles, '')
  }
  if(numberOfFiles == 0){
    file1Name = newFileName
    file1Content = newFileContent
    document.getElementById('file1').innerHTML = '<button onclick="displayFile(1)"> ' + file1Name + '</button><a href="javascript:editFile(1)">Edit</a>'
    numberOfFiles = 1
    addResult('Finished Creating File: ' + numberOfFiles, '')
  }else if(numberOfFiles == 1){
    file2Name = newFileName
    file2Content = newFileContent
    document.getElementById('file2').innerHTML = '<button onclick="displayFile(2)"> ' + file2Name + '</button><a href="javascript:editFile(2)">Edit</a>'
    numberOfFiles = 2
    addResult('Finished Creating File: ' + numberOfFiles, '')
  }else if(numberOfFiles == 2){
    file3Name = newFileName
    file3Content = newFileContent
    document.getElementById('file3').innerHTML = '<button onclick="displayFile(3)"> ' + file3Name + '</button><a href="javascript:editFile(3)">Edit</a>'
    numberOfFiles = 3
    addResult('Finished Creating File: ' + numberOfFiles, '')
  }else if(numberOfFiles == 3){
    file4Name = newFileName
    file4Content = newFileContent
    document.getElementById('file4').innerHTML = '<button onclick="displayFile(4)"> ' + file4Name + '</button><a href="javascript:editFile(4)">Edit</a>'
    numberOfFiles = 4
    addResult('Finished Creating File: ' + numberOfFiles, '')
  }else if(numberOfFiles == 4){
    file5Name = newFileName
    file5Content = newFileContent
    document.getElementById('file5').innerHTML = '<button onclick="displayFile(5)"> ' + file5Name + '</button><a href="javascript:editFile(5)">Edit</a>'
    numberOfFiles = 5
    addResult('Finished Creating File: ' + numberOfFiles, '')
  }
}
function editFile(whatone){
  addResult('Editing File: ' + whatone, '')
  if(whatone == 1){
    var newerFileContent = prompt('Editing ' + file1Name, file1Content)
    file1Content = newerFileContent
    addResult('Finished Editing File: ' + whatone, '')
  }else if(whatone == 2){
    var newerFileContent = prompt('Editing ' + file2Name, file2Content)
    file2Content = newerFileContent
     addResult('Finished Editing File: ' + whatone, '')
  }else if(whatone == 3){
    var newerFileContent = prompt('Editing ' + file3Name, file3Content)
    file3Content = newerFileContent
     addResult('Finished Editing File: ' + whatone, '')
  }else if(whatone == 4){
    var newerFileContent = prompt('Editing ' + file4Name, file4Content)
    file4Content = newerFileContent
     addResult('Finished Editing File: ' + whatone, '')
  }else if(whatone == 5){
    var newerFileContent = prompt('Editing ' + file5Name, file5Content)
    file5Content = newerFileContent
     addResult('Finished Editing File: ' + whatone, '')
  }
}
function displayFile(fileNo){
  
  if(fileNo == 1){
    //alert(file1Content)
    
    if(file1Name.includes('.js')){
      eval(file1Content)
    }else if(file1Name.includes('.site')){
      showChrome(file1Content)
      
    }else if(file1Name.includes('.ink')){
      changeDirectory(file1Content.replace(/dir=/, ''))
    }else{
      document.getElementById('theText').innerHTML = file1Content
    document.getElementById('theTextTitle').innerHTML = '<a href="javascript:editFileName(1)">' + file1Name + '</a>'
      open('txtViewer')
    }
  }else if(fileNo == 2){
    //alert(file2Content)
    if(file2Name.includes('.js')){
      eval(file2Content)
    }else if(file2Name.includes('.site')){
      showChrome(file2Content)
    }else if(file2Name.includes('.ink')){
      changeDirectory(file2Content.replace(/dir=/, ''))
    }else{
      open('txtViewer')
    document.getElementById('theText').innerHTML = file2Content
    document.getElementById('theTextTitle').innerHTML = '<a href="javascript:editFileName(2)">' + file2Name + '</a>'
    }
    
  }else if(fileNo == 3){
    //alert(file3Content)
    if(file3Name.includes('.js')){
      eval(file3Content)
    }else if(file3Name.includes('.site')){
      showChrome(file3Content)
    }else if(file3Name.includes('.ink')){
      changeDirectory(file3Content.replace(/dir=/, ''))
    }else{
      open('txtViewer')
    document.getElementById('theText').innerHTML = file3Content
    document.getElementById('theTextTitle').innerHTML = file3Name
    }
    
  }else if(fileNo == 4){
    //alert(file4Content)
    if(file4Name.includes('.js')){
      eval(file4Content)
    }else if(file4Name.includes('.site')){
      showChrome(file4Content)
    }else if(file4Name.includes('.ink')){
      changeDirectory(file3Content.replace(/dir=/, ''))
    }else{
      open('txtViewer')
    document.getElementById('theTextTitle').innerHTML = file4Name
    document.getElementById('theText').innerHTML = file4Content
    }
    
  }else if(fileNo == 5){
    if(file5Name.includes('.js')){
      eval(file5Content)
    }else if(file5Name.includes('.site')){
      showChrome(file5Content)
    }else if(file5Name.includes('.ink')){
      changeDirectory(file5Content.replace(/dir=/, ''))
    }else{
      open('txtViewer')
    document.getElementById('theTextTitle').innerHTML = file5Name
    document.getElementById('theText').innerHTML = file5Content
    }
  }
}
function editFileName(whatone){
  addResult('Editing File: ' + whatone, '')
  if(whatone == 1){
    var newerFileName = prompt('Editing ' + file1Name, file1Name)
    file1Name = newerFileName
    addResult('Finished Editing File: ' + whatone, '')
    document.getElementById('file1').innerHTML = '<button onclick="displayFile(1)"> ' + file1Name + '</button><a href="javascript:editFile(1)">Edit</a>'
  }else if(whatone == 2){
    var newerFileName = prompt('Editing ' + file2Name, file2Name)
    file2Name = newerFileName
     addResult('Finished Editing File: ' + whatone, '')
    document.getElementById('file2').innerHTML = '<button onclick="displayFile(2)"> ' + file2Name + '</button><a href="javascript:editFile(2)">Edit</a>'
  }else if(whatone == 3){
    var newerFileName = prompt('Editing ' + file3Name, file3Name)
    file3Name = newerFileName
    document.getElementById('file5').innerHTML = '<button onclick="displayFile(3)"> ' + file3Name + '</button><a href="javascript:editFile(3)">Edit</a>'
     addResult('Finished Editing File: ' + whatone, '')
  }else if(whatone == 4){
    var newerFileName = prompt('Editing ' + file4Name, file4Name)
    file4Name = newerFileName
    document.getElementById('file5').innerHTML = '<button onclick="displayFile(4)"> ' + file4Name + '</button><a href="javascript:editFile(4)">Edit</a>'
     addResult('Finished Editing File: ' + whatone, '')
  }else if(whatone == 5){
    var newerFileName = prompt('Editing ' + file5Name, file5Name)
    file5Name = newerFileName
     addResult('Finished Editing File: ' + whatone, '')
  }
}
function sysFile(systemFile){
  if(systemFile == 'version'){
    var newVersion = prompt('Editing version.js', version)
    version = newVersion
  }else if(systemFile == 'debugMode'){
    //Debug Mode File Start
    var newDebugMode = prompt('Editing debugMode.opt')
    if(newDebugMode == 'true'){
      eval('debugMode = true')
    }else if(newDebugMode == 'false'){
      eval('debugMode = false')
    }else{
      alert('err_invalid_boolean_string')
      
    }
    //Debug Mode File End
  }else if(systemFile == 'menu-bar'){
    var newMenuDisplay = prompt('Editing menu-bar.js', top-bar.style.display)
    if(newMenuDisplay == 'block'){
      top_bar.style.display = "block"
    }else if(newMenuDisplay == 'none'){
      top_bar.style.display = "none"
    }else{
      alert('Error: ' + newMenuDisplay + '_invalid_keyword')
    }
  }else if(systemFile == 'pingServer'){
    var newPing = prompt('Editing serverPings.js', serverPings)
    eval('serverPings = newPing;')
  }
}