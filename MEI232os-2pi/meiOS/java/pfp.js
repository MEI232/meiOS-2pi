var statusEffect = 'I am a meiOS user'
var image = 'https://w0.peakpx.com/wallpaper/682/665/HD-wallpaper-macos-12-digital-art-monterey.jpg'
var pfpImage = '<div class="dropdown"><button class="dropbtn"><img src="' + image +'" style="border-radius: 50%" height="20" width="20" /></button><div  class="dropdown-content">' + statusEffect + '</div></div>'

function changePfp(){
  document.getElementById('background').innerHTML = '<a href="javascript:changePfpE(1)"><img src="https://static.wikia.nocookie.net/3b3acaad-0953-4944-9646-b9de78caa176/scale-to-width/755" height="50" width="50"/></a><a href="javascript:changePfpE(2)"><img src="https://pbs.twimg.com/media/Ev0FxZQXMAMnF52.jpg" height="50" width="50"></a> <br> <a href="javascript:customPfp()" style="text-decoration: none; color: cyan;">Upload your own!</a>'
}
function changePfpE(number){
  if(number == 1){
    pfpImage = '<div class="dropdown"><button class="dropbtn"><img src="https://static.wikia.nocookie.net/3b3acaad-0953-4944-9646-b9de78caa176/scale-to-width/755" style="border-radius: 50%;" height="20" width="20"/></button><div  class="dropdown-content">' + statusEffect + '</div></div>'
    image = 'https://static.wikia.nocookie.net/3b3acaad-0953-4944-9646-b9de78caa176/scale-to-width/755'
  }else if(number == 2){
    pfpImage = '<div class="dropdown"><button class="dropbtn"><img src="https://pbs.twimg.com/media/Ev0FxZQXMAMnF52.jpg" height="20" width="20" style="border-radius: 50%" /></button><div  class="dropdown-content">' + statusEffect + '</div></div>'
    image = 'https://pbs.twimg.com/media/Ev0FxZQXMAMnF52.jpg'
  }
}
function customPfp(){
  if(userRank = 'premium'){
    var newPfp = prompt('Paste link here: ')
    if(newPfp.includes('.gif')){
      alert('Only Ultra Premium members can upload GIFs!')
    }else if(newPfp.includes('.png')){
      pfpImage = '<img src="' + newPfp + '" style="border-radius: 50%;" height="20" width="20"/>'
        image = newPfp
    }else if(newPfp.includes('.jpg')){
      pfpImage = '<img src="' + newPfp + '" style="border-radius: 50%;" height="20" width="20"/>'
      image = newPfp
    }else if(newPfp.includes('.jpeg')){
      pfpImage = '<img src="' + newPfp + '" style="border-radius: 50%;" height="20" width="20"/>'
      image = newPfp
    }else if(newPfp.includes('.webp')){
      pfpImage = '<img src="' + newPfp + '" style="border-radius: 50%;" height="20" width="20"/>'
      image = newPfp
    }else{
      alert('Please use a supported file format: .png, .jpg, .jpeg, .webp')
    }
    
  }else if(userRank == 'premium.ultra'){
    var newPfp = prompt('Paste link here: ')
    if(newPfp.includes('.gif')){
      pfpImage = '<img src="' + newPfp + '" style="border-radius: 50%;" height="20" width="20"/>'
      image = newPfp
    }else if(newPfp.includes('.png')){
      pfpImage = '<img src="' + newPfp + '" style="border-radius: 50%;" height="20" width="20"/>'
      image = newPfp
    }else if(newPfp.includes('.jpg')){
      pfpImage = '<img src="' + newPfp + '" style="border-radius: 50%;" height="20" width="20"/>'
      image = newPfp
    }else if(newPfp.includes('.jpeg')){
      pfpImage = '<img src="' + newPfp + '" style="border-radius: 50%;" height="20" width="20"/>'
      image = newPfp
    }else if(newPfp.includes('.webp')){
      pfpImage = '<img src="' + newPfp + '" style="border-radius: 50%;" height="20" width="20"/>'
      image = newPfp
    }else{
      alert('Please use a supported file format: .png, .jpg, .jpeg, .webp, .gif')
    }
    
  }else{
    if(confirm('Requires rank: Premium, would you like to view premium perks?')){
    premiumMember()
    }
  }
}
function changeStatusEffect(){
  //if(confirm('Changing your status will reset your avatar, do you wish to continue?')){
  var meowmeowmeow = prompt('Changing Status... ', statusEffect)
  changeStatus(meowmeowmeow)
 // }
}
function changeStatus(newText){
  
  
  if(username == 'MEI232'){
    var newStatus = '<img src="meiOS/assets/admin.png" title="Official meiOS admin" height="10px" width="10px" /> - ' + newText
  }else if(username == 'Spoot'){
    var newStatus = '<img src="meiOS/assets/admin.png" title="Official meiOS admin" height="10px" width="10px" /> - ' + newText
  }else if(username == 'snakekitty'){
    var newStatus = '<img src="meiOS/assets/admin.png" title="Official meiOS staff" height="10px" width="10px" /> - ' + newText
  }else if(userRank == 'premium'){
    var newStatus = '<a href="javascript:premiumMember()"><img src="https://pngimg.com/uploads/diamond/diamond_PNG6675.png" title="Premium Member" height="10px" width="10px" /></a> - ' + newText
  }else if(userRank == 'premium.ultra'){
    var newStatus = '<a href="javascript:premiumMember()"><img src="' + image + '" title="Premium Member" height="10px" width="10px" /></a> - ' + newText
  }else{
    newStatus = newText
  }
    pfpImage = '<div class="dropdown"><button class="dropbtn"><img src="' + image + '" style="border-radius: 50%" height="20" width="20" /></button><div  class="dropdown-content">' + statusEffect + '</div></div>'
  
  statusEffect = newStatus
  
}