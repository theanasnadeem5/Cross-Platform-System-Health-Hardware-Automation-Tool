document.getElementById('os').textContent=navigator.platform;
document.getElementById('browser').textContent=navigator.userAgent.split(' ')[0];
document.getElementById('screen').textContent=screen.width+' x '+screen.height;
function net(){document.getElementById('network').textContent=navigator.onLine?'Online':'Offline';}
net();
setInterval(()=>document.getElementById('clock').textContent=new Date().toLocaleTimeString(),1000);
if(navigator.getBattery){navigator.getBattery().then(b=>{document.getElementById('battery').textContent=Math.round(b.level*100)+'%';});}
document.getElementById('themeBtn').onclick=()=>document.body.classList.toggle('light');
let data=[20,40,30,60,50,70];
const ctx=document.getElementById('chart');
new Chart(ctx,{type:'line',data:{labels:['1','2','3','4','5','6'],datasets:[{label:'Activity',data:data}]}});
setInterval(()=>{data.shift();data.push(Math.floor(Math.random()*100));Chart.getChart(ctx).data.datasets[0].data=data;Chart.getChart(ctx).update();},2000);
