 function toggleDetails(id) {
  var details = document.getElementById(id);
  
  if (details.classList.contains('show-text')) {
    details.classList.remove('show-text');
  } else {
    details.classList.add('show-text');
  }
}