function dark() {
    let mododark = document.getElementById("dark-mode-toggle");
    document.body.classList.toggle('darkmode')
}

var modal1 = document.getElementById("Modal1");
var modal2 = document.getElementById("Modal2");
var modal3 = document.getElementById("Modal3");
var modal4 = document.getElementById("Modal4");
var modal5 = document.getElementById("Modal5");
var modal6 = document.getElementById("Modal6");
var modal7 = document.getElementById("Modal7");
var modal8 = document.getElementById("Modal8");

var btn1 = document.getElementById("Btn1");
var btn2 = document.getElementById("Btn2");
var btn3 = document.getElementById("Btn3");
var btn4 = document.getElementById("Btn4");
var btn5 = document.getElementById("Btn5");
var btn6 = document.getElementById("Btn6");
var btn7 = document.getElementById("Btn7");
var btn8 = document.getElementById("Btn8");

var span1 = document.getElementsByClassName("close1")[0];
var span2 = document.getElementsByClassName("close2")[0];
var span3 = document.getElementsByClassName("close3")[0];
var span4 = document.getElementsByClassName("close4")[0];
var span5 = document.getElementsByClassName("close5")[0];
var span6 = document.getElementsByClassName("close6")[0];
var span7 = document.getElementsByClassName("close7")[0];
var span8 = document.getElementsByClassName("close8")[0];


btn1.onclick = function() {
  modal1.style.display = "block";
}

span1.onclick = function() {
  modal1.style.display = "none";
}

window.onclick = function(event) {
  if (event.target == modal1) {
    modal1.style.display = "none";
  }
}

btn2.onclick = function() {
    modal2.style.display = "block";
  }
  
  span2.onclick = function() {
    modal2.style.display = "none";
  }
  
  window.onclick = function(event) {
    if (event.target == modal2) {
      modal2.style.display = "none";
    }
  }


  btn3.onclick = function() {
    modal3.style.display = "block";
  }
  
  span3.onclick = function() {
    modal3.style.display = "none";
  }
  
  window.onclick = function(event) {
    if (event.target == modal3) {
      modal3.style.display = "none";
    }
  }

  

  btn4.onclick = function() {
    modal4.style.display = "block";
  }
  
  span4.onclick = function() {
    modal4.style.display = "none";
  }
  
  window.onclick = function(event) {
    if (event.target == modal4) {
      modal4.style.display = "none";
    }
  }



  btn5.onclick = function() {
    modal5.style.display = "block";
  }
  
  span5.onclick = function() {
    modal5.style.display = "none";
  }
  
  window.onclick = function(event) {
    if (event.target == modal5) {
      modal5.style.display = "none";
    }
  }



  btn6.onclick = function() {
    modal6.style.display = "block";
  }
  
  span6.onclick = function() {
    modal6.style.display = "none";
  }
  
  window.onclick = function(event) {
    if (event.target == modal6) {
      modal6.style.display = "none";
    }
  }



  btn7.onclick = function() {
    modal7.style.display = "block";
  }
  
  span7.onclick = function() {
    modal7.style.display = "none";
  }
  
  window.onclick = function(event) {
    if (event.target == modal7) {
      modal7.style.display = "none";
    }
  }



  btn8.onclick = function() {
    modal8.style.display = "block";
  }
  
  span8.onclick = function() {
    modal8.style.display = "none";
  }
  
  window.onclick = function(event) {
    if (event.target == modal8) {
      modal8.style.display = "none";
    }
  }






function mascara_cpf() {
    var cpf_formatado = document.getElementById("cpf").value
    if (cpf_formatado[3] != ".") {
        if (cpf_formatado[3] != undefined) {

            document.getElementById("cpf").value = cpf_formatado.slice(0, 3) + "." + cpf_formatado[3];
        }
    }
    if (cpf_formatado[7] != ".") {
        if (cpf_formatado[7] != undefined) {

            document.getElementById("cpf").value = cpf_formatado.slice(0, 7) + "." + cpf_formatado[7];
        }
    }
    if (cpf_formatado[11] != "-") {
        if (cpf_formatado[11] != undefined) {

            document.getElementById("cpf").value = cpf_formatado.slice(0, 11) + "-" + cpf_formatado[11];
        }
    }

}



function mascara_telefone() {

    var telefone = document.getElementById("telefone").value
    console.log(telefone)
    telefone = telefone.slice(0, 14)
    console.log(telefone)
    document.getElementById("telefone").value = telefone
    telefone = document.getElementById("telefone").value.slice(0, 10)
    console.log(telefone)


    var telefone_formatado = document.getElementById("telefone").value
    if (telefone_formatado[0] != "(") {
        if (telefone_formatado[0] != undefined) {
            document.getElementById("telefone").value = "(" + telefone_formatado[0];
        }
    }

    if (telefone_formatado[3] != ")") {
        if (telefone_formatado[3] != undefined) {
            document.getElementById("telefone").value = telefone_formatado.slice(0, 3) + ")" + telefone_formatado[3]
        }
    }

    if (telefone_formatado[9] != "-") {
        if (telefone_formatado[9] != undefined) {
            document.getElementById("telefone").value = telefone_formatado.slice(0, 9) + "-" + telefone_formatado[9]
        }
    }
}


function mascara_rg() {
  var rg_formatado = document.getElementById("rg").value
  if (rg_formatado[2] != ".") {
      if (rg_formatado[2] != undefined) {

          document.getElementById("rg").value = rg_formatado.slice(0, 2) + "." + rg_formatado[2];
      }
  }
  if (rg_formatado[7] != ".") {
      if (rg_formatado[7] != undefined) {

          document.getElementById("rg").value = rg_formatado.slice(0, 7) + "." + rg_formatado[7];
      }
  }
  if (rg_formatado[11] != "-") {
      if (rg_formatado[11] != undefined) {

          document.getElementById("rg").value = rg_formatado.slice(0, 11) + "-" + rg_formatado[11];
      }
  }

}


document.getElementsByClassName('button').addEventListener('submit', e => {
  e.preventDefault();
  alert('Formulário enviado com sucesso!');
  closeModal();
});