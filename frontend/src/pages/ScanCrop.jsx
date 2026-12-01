import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { UploadCloud, Sparkles } from 'lucide-react';
import Sidebar from '../components/Sidebar.jsx';
import Topbar from '../components/Topbar.jsx';

const MAX_BYTES = 5 * 1024 * 1024;
const OK_TYPES = ['image/jpeg', 'image/png', 'image/webp'];

export default function ScanCrop() {
  const navigate = useNavigate();
  const inputRef = useRef(null);
  const [preview, setPreview] = useState(null);
  const [fileName, setFileName] = useState('');
  const [drag, setDrag] = useState(false);
  const [error, setError] = useState('');
  const [farm, setFarm] = useState('Mohan Farm');
  const [crop, setCrop] = useState('Tomato');

  useEffect(() => () => {
    if (preview?.startsWith('blob:')) URL.revokeObjectURL(preview);
  }, [preview]);

  const handleFile = (file) => {
    if (!file) return;
    if (!OK_TYPES.includes(file.type)) return setError('Please choose a JPG, JPEG, PNG or WEBP image.');
    if (file.size > MAX_BYTES) return setError('Image must be 5 MB or smaller.');
    setError('');
    setFileName(file.name);
    const nextPreview = URL.createObjectURL(file);
    setPreview((current) => {
      if (current?.startsWith('blob:')) URL.revokeObjectURL(current);
      return nextPreview;
    });
  };

  const onDrop = (e) => {
    e.preventDefault();
    setDrag(false);
    handleFile(e.dataTransfer.files?.[0]);
  };

  const analyze = () => {
    if (!preview) return setError('Upload a leaf image first.');
    navigate('/result', { state: { preview, crop, farm } });
  };

  return (
    <div className="shell">
      <Sidebar activePath="/scan" />
      <main className="main scan-wrap">
        <Topbar title="Scan Crop" subtitle="Upload a plant leaf image to detect potential disease using AI." user={null} />

        <div
          className={`dropzone ${drag ? 'drag' : ''}`}
          onClick={() => inputRef.current?.click()}
          onDragOver={(e) => { e.preventDefault(); setDrag(true); }}
          onDragLeave={() => setDrag(false)}
          onDrop={onDrop}
        >
          {preview ? (
            <>
              <img src={preview} alt="Selected leaf" />
              <h4>{fileName}</h4>
              <small>Click to choose a different image</small>
            </>
          ) : (
            <>
              <UploadCloud size={44} />
              <h4>Drag &amp; drop a leaf image here<br />or click to browse</h4>
              <small>JPG, PNG, JPEG or WEBP (Max 5 MB)</small>
            </>
          )}
          <input
            ref={inputRef} type="file" accept="image/png,image/jpeg,image/webp" hidden
            onChange={(e) => handleFile(e.target.files?.[0])}
          />
        </div>

        {error && <p style={{ color: 'var(--red)', textAlign: 'center', fontSize: 13, marginBottom: 12 }}>{error}</p>}

        <div className="form-row">
          <label>Select Farm</label>
          <select className="select" value={farm} onChange={(e) => setFarm(e.target.value)}>
            <option>Mohan Farm</option><option>Green Valley</option><option>River Side</option>
          </select>
          <label>Select Crop</label>
          <select className="select" value={crop} onChange={(e) => setCrop(e.target.value)}>
            <option>Tomato</option><option>Potato</option><option>Chilli</option><option>Wheat</option>
          </select>
        </div>

        <div className="form-row">
          <button className="btn btn-primary btn-block" onClick={analyze}><Sparkles size={16} /> Analyze Crop</button>
        </div>
      </main>
    </div>
  );
}
