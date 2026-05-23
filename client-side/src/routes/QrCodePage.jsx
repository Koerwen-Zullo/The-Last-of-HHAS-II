import QrCodeQueue from "../static/images/qrCode.png";
export default function QrCodePage() {
  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <img src={QrCodeQueue} alt="QrCode" />
      <h2 style={{ marginTop: "20px" }}>Scan the QR code to join the queue</h2>
    </div>
  );
}
