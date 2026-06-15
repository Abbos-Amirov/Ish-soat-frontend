import { Download, FileSpreadsheet, FileText } from 'lucide-react';
import Button from '../common/Button';

export default function ExportButton({ data, filename = 'hisobot', type = 'csv' }) {
  const exportCSV = () => {
    if (!data?.length) return;
    const headers = Object.keys(data[0]).join(',');
    const rows = data.map((row) => Object.values(row).join(',')).join('\n');
    const csv = `${headers}\n${rows}`;
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${filename}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const exportJSON = () => {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${filename}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="flex gap-2">
      <Button variant="secondary" size="sm" onClick={exportCSV}>
        <FileSpreadsheet size={16} />
        Excel (CSV)
      </Button>
      <Button variant="secondary" size="sm" onClick={exportJSON}>
        <FileText size={16} />
        JSON
      </Button>
      <Button variant="primary" size="sm" onClick={exportCSV}>
        <Download size={16} />
        Yuklab olish
      </Button>
    </div>
  );
}
