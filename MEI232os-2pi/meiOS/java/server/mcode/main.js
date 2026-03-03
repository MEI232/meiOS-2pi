
function newApp(name, text, draggable, inDock){
  mcode.style.display = 'block'
  document.getElementById('mcodeText').innerHTML = text;
  document.getElementById('mcodetitle').innerHTML = name + '<button onclick="mcode.style.display = \'none\'" style="float: left;">🔴</button>';
  if(draggable == true){
    dragElement(document.getElementById('mcodeApp'))
  }else{
    
  }
  if(inDock == true){
    document.getElementById('mcodeIcon').innerHTML = name;
    document.getElementById('mcodeIconLink').innerHTML = '<img src="https://static.thenounproject.com/png/3735581-200.png">'
  }
}
var mcode = document.getElementById('mcodeApp')
mcode.style.display = 'none'

function openM(){
  if(name != null){
   addResult('openM()', '[ERR] App is not created yet!') 
  }else{
  mcode.style.display = 'block'
  }
}
function deleteM(){
  delete name;
  delete text;
  delete draggable
  delete inDock;
  document.getElementById('mcodeIcon').innerHTML = ''
    document.getElementById('mcodeIconLink').innerHTML = ''
}
function setIcon(link){
  if(name != null){
    addResult('setIcon(' + link + ')', '[ERR] App is not created yet!')
  }else{
  addResult('setIcon(' + link + ')', 'Changed the icon')
  document.getElementById('mcodeIconLink').innerHTML = '<img src="' + link + '">'
  }
}