function generateCard() {
    // Récupération des données
    const name = document.getElementById('name').value;
    const id = document.getElementById('idNumber').value;
    const major = document.getElementById('major').value;
    const photoInput = document.getElementById('photoInput');

    // Mise à jour du texte
    document.getElementById('resName').innerText = name.toUpperCase();
    document.getElementById('resId').innerText = id;
    document.getElementById('resMajor').innerText = major;

    // Mise à jour de la photo
    if (photoInput.files && photoInput.files[0]) {
        const reader = new FileReader();
        reader.onload = function(e) {
            document.getElementById('previewPhoto').src = e.target.result;
        }
        reader.readAsDataURL(photoInput.files[0]);
    }
}

// Téléchargement de la carte en image
document.getElementById('downloadBtn').addEventListener('click', function() {
    const card = document.getElementById('studentCard');
    html2canvas(card).then(canvas => {
        const link = document.createElement('a');
        link.download = 'carte-etudiant.jpg';
        link.href = canvas.toDataURL('image/jpeg');
        link.click();
    });
});