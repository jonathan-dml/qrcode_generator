function generateQR() {
    const text = document.getElementById("textInput").value;
    const qrContainer = document.getElementById("qrcode");
    qrContainer.innerHTML = ""; // clear previous QR code

    new QRCode(qrContainer, {
        text: text,
        width: 200,
        height: 200,
    });
}

function downloadQR() {
    const img =
        document.querySelector("#qrcode img") ||
        document.querySelector("#qrcode canvas");
    const link = document.createElement("a");
    link.download = "qrcode.png";
    link.href = img.src || img.toDataURL();
    link.click();
}
