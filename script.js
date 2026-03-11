```javascript
function checkQuiz(){

let answers={
q1:"c",
q2:"b",
q3:"a",
q4:"a",
q5:"a",
q6:"a"
};

let form=document.forms["quizForm"];
let attempted=0;
let correct=0;
let total=6;
let details="";

for(let i=1;i<=6;i++){

let q="q"+i;
let options=form[q];
let userAns="";

for(let j=0;j<options.length;j++){
if(options[j].checked){
userAns=options[j].value;
}
}

if(userAns!=""){
attempted++;

if(userAns===answers[q]){
correct++;
details+="Question "+i+": Correct<br>";
}
else{
details+="Question "+i+": Wrong (Correct Answer: "+answers[q]+")<br>";
}
}

}

let marks=correct;

document.getElementById("result").innerHTML=
"Attempted: "+attempted+" / "+total+
"<br>Correct: "+correct+
"<br>Total Marks: "+marks;

document.getElementById("details").innerHTML=details;

}
```
