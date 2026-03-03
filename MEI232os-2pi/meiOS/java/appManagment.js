
function proccessSearch(){
  var searchTerm = document.getElementById('searchForm').value
  var searchTerm1 = searchTerm.toLowerCase()
  if(searchTerm1.includes('chrome')){
    x.style.display = "block";
    document.getElementById('chromium').innerHTML = '<a  href="javascript:open(\'chrome\')"><img src="meiOS/assets/background/ChromeOpen.png"></img></a>'
    animatedClose("search", z)
  }else if(searchTerm1.includes('files')){
    searchOpen = false
    open('files')
    animatedClose("search", z)
  }else if(searchTerm1.includes('settings')){
    searchOpen = false
    open('settings')
    animatedClose("search", z)
  }else if(searchTerm1.includes('text')){
    searchOpen = false
    open('txtViewer')
    animatedClose("search", z)
  }else if(searchTerm1.includes('https://')){
    open('chrome')
    document.getElementById('chrome1').innerHTML = '<iframe id="chrome2" src="' + searchTerm1 + '" height="800" width="1000"></iframe>'
    animatedClose("search", z)
  }else if(searchTerm1.includes('chat')){
    open(chat)
    animatedClose("search", z)
  }
  if(file1Name == null){
    
  }else{
    if(searchTerm1.includes(file1Name)){
      displayFile(1)
      searchOpen = false
      animatedClose("search", z)
    }
  }
  if(file2Name == null){
    
  }else{
    if(searchTerm1.includes(file2Name)){
      displayFile(2)
      searchOpen = false
      animatedClose("search", z)
    }
  }
  if(file3Name == null){
    
  }else{
    if(searchTerm1.includes(file3Name)){
      displayFile(3)
      searchOpen = false
      animatedClose("search", z)
    }
  }
  if(file4Name == null){
    
  }else{
    if(searchTerm1.includes(file4Name)){
      displayFile(4)
      searchOpen = false
      animatedClose("search", z)
    }
  }
  
  

  z.style.display = 'none'
}
function min(what2){
  if(what2 == 'chrome'){
    setTimeout(closeChrome, 400)
    document.getElementById('chrome').classList.add('coolClose')
  }else if(what2 == 'lolbeans'){
    animatedClose('lolbeans', e)
    minimizedLolbeans = true
  }
}
function closeChrome(){
  x.style.display = "none";
  document.getElementById('chrome').classList.remove('coolClose')
}
function close(what){
  addResult('Closed App: ' + what, '')
  if(what == 'chrome'){
    x.style.display = "none";
    document.getElementById('chrome1').innerHTML = '<iframe src="meiOS/documents/webbrowserhome.html" height="800" width="1000"></iframe>'
    document.getElementById('chromium').innerHTML = '<a  href="javascript:open(\'chrome\')"><img loading="lazy" src="https://cdn-icons-png.flaticon.com/512/220/220218.png"></img></a>'
    document.getElementById('chromeQuit').innerHTML = ''
    
  }else if(what == 'docs'){
    //y.style.display = "none";
    animatedClose("docs", y)
  }else if(what == 'files'){
    animatedClose("files", a)
    //a.style.display = "none";
  }else if(what == 'settings'){
    animatedClose("settings", b)
    //b.style.display = "none";
  }else if(what == 'txtViewer'){
    animatedClose("textViewer", c)
    //c.style.display = "none";
  }else if(what == "store"){
    animatedClose("appStore", d)
  }else if(what == "lolbeans"){
    animatedClose('lolbeans', e)
    minimizedLolbeans = false
    document.getElementById("lolbeansAdHeight").innerHTML = ""
    document.getElementById("lolbeansthingy").innerHTML = ''
    document.getElementById('lolbeansQuit').innerHTML = ''
  }else if(what == "sysInfo"){
    animatedClose('systemInformation', f)
    
  }else if(what == 'news'){
    animatedClose('news', news)
    document.getElementById('newss').innerHTML = ''
  }
}
function open(what){
  if(what == 'chrome'){
    x.style.display = "block";
    document.getElementById('chromium').innerHTML = '<a  href="javascript:open(\'chrome\')"><img loading="lazy" src="meiOS/assets/ChromeOpen.png"></img></a>'
    document.getElementById('chromeQuit').innerHTML = '<a href="javascript:close(\'chrome\')">Quit Chrome</a>'
    
  }else if(what == 'docs'){
    
    
    
    y.style.display = "block";
    
      
  }else if(what == 'search'){
    z.style.display = 'block'
  }else if(what == 'files'){
    a.style.display = "block";
  }else if(what == 'settings'){
    b.style.display = "block";
  }else if(what == 'txtViewer'){
    c.style.display = "block";
  }else if(what == 'store'){
    d.style.display = "block"
  }else if(what == 'lolbeans'){
    e.style.display = "block"
    document.getElementById("lolbeansAdHeight").innerHTML = "<a href='javascript:lolbeansdim()' style='text-decoration: none;'>Lolbeans Dimensions</a>"
    document.getElementById('lolbeansQuit').innerHTML = '<a href="javascript:close(\'lolbeans\')">Quit Lolbeans</a>'
    if(minimizedLolbeans == false){
    document.getElementById("lolbeansthingy").innerHTML = '<iframe id="lolbeansthingy1" src="https://lolbeans.io" width="500" height="500"></iframe>'
    }else{
      
    }
  }else if(what == 'sysInfo'){
    f.style.display = "block"
  }else if(what == 'news'){
    news.style.display = 'block'
    document.getElementById('newss').innerHTML = '<iframe src="https://mei232os-2news.w3spaces.com/index.html" width=\'500px\' height="500px"></iframe>'
    
  }
}
function animatedClose(id, variable){
  document.getElementById(id).classList.add('coolClose')
  setTimeout(() => {
  variable.style.display = "none";
    document.getElementById(id).classList.remove('coolClose')
}, 500)
}

function changeText(){
  setup.style.display = 'block'
  document.getElementById('setup1').innerHTML = 'Ok ' + username + '. Lets change how the text looks.'
  document.getElementById('setup2').innerHTML = '<form onclick="javascript:previewChanges()"><label for="font">Font Size</label><input name="font" id="font-size" type="text" value="' + document.getElementById('allHtml').style.fontSize + '" placeholder="Font size" /><label for="color">Text Color</label><input name="color" id="text-color" type="text" value="black" /></input></form><br><button onclick="saveText()">Save</button>'
}
function saveText(){
  document.getElementById('allHtml').style.fontSize = document.getElementById('font-size').value
  document.getElementById('allHtml').style.color = document.getElementById('text-color').value
  setup.style.display = 'none'
}