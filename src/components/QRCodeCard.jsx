import Card from './Card';

const QRCodeCard = ({ eventUrl }) => {
  const qrSrc = `https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${encodeURIComponent(eventUrl || 'https://www.ieee.org')}`;

  return (
    <Card title="QR Attendance">
      <p className="mb-3 text-sm text-slate-500">Students can scan this QR code at event entry.</p>
      <img src={qrSrc} alt="Event attendance QR code" className="h-40 w-40 rounded-lg border border-slate-200" />
    </Card>
  );
};

export default QRCodeCard;
