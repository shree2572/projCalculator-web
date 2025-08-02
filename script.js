let val1 = document.getElementById('val1');
let HV1 = '';
let val2 = document.getElementById('val2');
let HV2 = '';
let opera = document.getElementById('opera');
let hvO = '';
let opt = document.getElementById('finalOpt');

function inptOpera(ope){
  hvO = ope;
  opera.innerHTML = hvO;
  //console.log(hvO);
}

function inpt(num) {
  if(hvO == '') {
    HV1 += num; // update stored value
    val1.innerHTML = HV1; // show on screen if val1 is an Input
    //console.log(HV1); // log it for debugging
  }
  else{
    HV2 += num; // update stored value
    val2.innerHTML = HV2; // show on screen if val1 is an Input
    //console.log(HV2); // log it for debugging
  }
}

let inptPre;
let inptPost;
let calcAns;

function show() {
  // console.log("HV1 Value: " + HV1);
  // console.log("hvO Value: " + hvO);
  // console.log("HV2 Value: " + HV2);

  inptPre = parseInt(HV1)
  inptPost = parseInt(HV2)

  switch(hvO){
    case '+':
      calcAns = inptPre + inptPost;
      //console.log(calcAns);
      val1.innerHTML='';
      opera.innerHTML='';
      val2.innerHTML='';
      opt.innerHTML=calcAns;
      break;
    case '-':
      calcAns = inptPre - inptPost;
      //console.log(calcAns);
      val1.innerHTML='';
      opera.innerHTML='';
      val2.innerHTML='';
      opt.innerHTML=calcAns;
      break;
        
    case '*':
      calcAns= inptPre * inptPost;
      //console.log(calcAns);
      val1.innerHTML='';
      opera.innerHTML='';
      val2.innerHTML='';
      opt.innerHTML=calcAns;
      break;
          
    case '/':
      calcAns= inptPre / inptPost;
      //console.log(calcAns);
      val1.innerHTML='';
      opera.innerHTML='';
      val2.innerHTML='';
      opt.innerHTML=calcAns;
      break;
  }
}

function allClear(){
  HV1='';
  HV2='';
  hvO='';
  val1.innerHTML='';
  opera.innerHTML='';
  val2.innerHTML='';
  opt.innerHTML='';
  inptPre=null;
  inptPost=null;
  calcAns=0;
}