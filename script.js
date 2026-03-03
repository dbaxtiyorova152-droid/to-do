// Tugma bosilishi yoki klaviatura orqali kiritish uchun
function knopka(event) {
  let inp = document.querySelector(".form-control");
  
  if (event.keyCode == 46) { // Delete tugmasi
    if (inp.value.trim()) {
      let list = document.querySelector(".list");
      let li = document.createElement("li");
      li.innerHTML = inp.value;
      list.append(li);
      inp.value = "";
    } else {
      alert("Iltimos, matn kiriting!");
    }
    
  } else if (event.keyCode == 13) { // Enter tugmasi
    if (inp.value.trim()) {
      let list = document.querySelector(".list");
      let li = document.createElement("li");
      li.innerHTML = inp.value;
      list.append(li);
      inp.value = "";
    } else {
      alert("Iltimos, matn kiriting!");
    }



  } else if (event.keyCode == 27) { // Escape tugmasi
    inp.value = "";
  }
}
  if (inp.value.trim()) {
    let list = document.querySelector(".list");
    let li = document.createElement("li");
    li.innerHTML = inp.value;
    list.append(li);
    inp.value = "";
  } else {
    alert("Iltimos, matn kiriting!");
  }

    
