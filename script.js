let model = undefined;
let image = new Image();

const status = document.getElementById('status');
const fileInput = document.getElementById('image-upload');
const canvas = document.getElementById('output-canvas');
const ctx = canvas.getContext('2d');

// Memuat model COCO-SSD
async function loadModel() {
    status.innerText = 'Loading model... This may take a moment.';
    model = await cocoSsd.load();
    status.innerText = 'Model loaded. Select an image.';
}

// Fungsi untuk deteksi objek
async function detectObjects() {
    if (!model) {
        status.innerText = 'Model is not loaded yet.';
        return;
    }

    status.innerText = 'Detecting objects...';

    const predictions = await model.detect(image);
    
    // Menggambar gambar asli ke canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    canvas.width = image.width;
    canvas.height = image.height;
    ctx.drawImage(image, 0, 0);

    // Menggambar bounding box dan label untuk setiap prediksi
    predictions.forEach(prediction => {
        const [x, y, width, height] = prediction.bbox;

        ctx.beginPath();
        ctx.rect(x, y, width, height);
        ctx.lineWidth = 2;
        ctx.strokeStyle = '#00FFFF';
        ctx.fillStyle = '#00FFFF';
        ctx.stroke();

        ctx.font = '16px Arial';
        ctx.fillStyle = '#00FFFF';
        const labelText = `${prediction.class} (${Math.round(prediction.score * 100)}%)`;
        ctx.fillText(labelText, x, y > 10 ? y - 5 : 10);
    });

    status.innerText = 'Detection complete.';
}

// Event listener untuk file input
fileInput.addEventListener('change', (event) => {
    const file = event.target.files[0];
    if (!file) {
        return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
        image.onload = () => {
            canvas.style.display = 'block';
            detectObjects();
        };
        image.src = e.target.result;
    };
    reader.readAsDataURL(file);
});

// Memuat model saat halaman dimuat
loadModel();