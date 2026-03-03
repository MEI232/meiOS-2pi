function changeBackground(){
  document.getElementById('background').innerHTML = '<a href="javascript:changeBackground1(\'1.6\')"><img src="meiOS/assets/background/mei232os2-1.6.png" height="50" width="50"></a><a href="javascript:changeBackground1(\'defaultNew\')"><img src="meiOS/assets/background/mei232os2-1.5.png" height="50" width="50"></a><a href="javascript:changeBackground1(\'meibackground\')"><img src="meiOS/assets/background/meibackground.jpeg" height="50" width="50"></a><a href="javascript:changeBackground1(\'duck\')"><img src="meiOS/assets/background/BingWallpaper.jpg" height="50" width="50"></a><a href="javascript:changeBackground1(\'default\')"><img src="meiOS/assets/background/mei232os2-1.4.140.png" height="50" width="50"></a><br><a href="javascript:changeBackground1(\'defaultOld\')"><img src="https://uhdwallpapers.org/uploads/converted/20/06/25/macos-big-sur-wwdc-2560x1440_785884-mm-90.jpg" height="50" width="50"></a><a href="javascript:changeBackground1(\'helen1\')"><img src="meiOS/assets/background/mei232os-helen.png" height="50" width="50" title="By: Helen"></a><br><a href="javascript:changeBackgroundCustom()">Upload Your Own</a><br>'
}
function changeBackground1(meow1324){
  newBackground1 = meow1324
  if(newBackground1 == 'default'){
    delete backgroundPic
    backgroundPic = 'meiOS/assets/background/mei232os2-1.4.140.png'
    document.body.style.backgroundImage = "url('meiOS/assets/background/mei232os2-1.4.140.png')";
    document.body.style.backgroundRepeat =  'no-repeat'
    document.body.style.backgroundSize = "cover"
  }else if(newBackground1 == 'defaultOld'){
    delete backgroundPic
    backgroundPic = 'https://uhdwallpapers.org/uploads/converted/20/06/25/macos-big-sur-wwdc-2560x1440_785884-mm-90.jpg'
    document.body.style.backgroundImage = "url('https://uhdwallpapers.org/uploads/converted/20/06/25/macos-big-sur-wwdc-2560x1440_785884-mm-90.jpg')";
    document.body.style.backgroundRepeat =  'no-repeat'
    document.body.style.backgroundSize = "cover"
  }else if(newBackground1 == 'defaultNew'){
    delete backgroundPic
    backgroundPic = 'meiOS/assets/background/mei232os2-1.5.png'
    document.body.style.backgroundImage = "url('meiOS/assets/background/mei232os2-1.5.png')";
    document.body.style.backgroundRepeat =  'no-repeat'
    document.body.style.backgroundSize = "cover"
  }else if(newBackground1 == 'meibackground'){
    delete backgroundPic
    backgroundPic = 'meiOS/assets/background/meibackground.jpeg'
    document.body.style.backgroundImage = "url('meiOS/assets/background/meibackground.jpeg')";
    document.body.style.backgroundRepeat =  'no-repeat'
    document.body.style.backgroundSize = "cover"
  }else if(newBackground1 == 'duck'){
    delete backgroundPic
    backgroundPic = 'meiOS/assets/background/BingWallpaper.jpg'
    document.body.style.backgroundImage = "url('meiOS/assets/background/BingWallpaper.jpg')";
    document.body.style.backgroundRepeat =  'no-repeat'
    document.body.style.backgroundSize = "cover"
  }else if(newBackground1 == 'helen1'){
    delete backgroundPic
    backgroundPic = 'meiOS/assets/background/mei232os-helen.png'
    document.body.style.backgroundImage = "url('meiOS/assets/background/mei232os-helen.png')";
    document.body.style.backgroundRepeat =  'no-repeat'
    document.body.style.backgroundSize = "cover"
  }else if(newBackground1 == '1.6'){
    delete backgroundPic
    backgroundPic = 'meiOS/assets/background/mei232os2-1.6.png'
    document.body.style.backgroundImage = "url('meiOS/assets/background/mei232os2-1.6.png')";
    document.body.style.backgroundRepeat =  'no-repeat'
    document.body.style.backgroundSize = "cover"
  }
  localStorage.setItem('backgroundUrl', backgroundPic)
}
function closeChangeBackground(){
  document.getElementById('background').innerHTML = ''
}
function changeBackgroundCustom(){
  
  addResult('Changed background', '')
   newBackground = prompt('Paste link here: ')
  
  
  if(newBackground == undefined){
    
  }else if(newBackground.includes('https://')){
    delete backgroundPic
    backgroundPic = newBackground
    document.body.style.backgroundImage = "url('" + backgroundPic + "')";
    document.body.style.backgroundRepeat =  'no-repeat'
    document.body.style.backgroundSize = "cover"
   localStorage.setItem('backgroundUrl', backgroundPic)

paragraph.appendChild(text);
  }else if(newBackground.includes('.jpg')){
    delete backgroundPic
    backgroundPic = newBackground;
    document.body.style.backgroundRepeat =  'no-repeat'
    document.body.style.backgroundImage = "url('" + backgroundPic + "')";
    document.body.style.backgroundSize = "cover"
    var background = newBackground;
   localStorage.setItem('backgroundUrl', backgroundPic)
  }else{
    alert("Please enter a valid URL")
  }
  
}