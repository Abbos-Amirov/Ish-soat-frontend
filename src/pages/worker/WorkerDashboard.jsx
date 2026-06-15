import { useState } from 'react';
import { useAuth } from '../../hooks/useAuth';
import { useClock } from '../../hooks/useClock';
import { usePhotoUpload } from '../../hooks/usePhotoUpload';
import ClockButton from '../../components/worker/ClockButton';
import TodayStatus from '../../components/worker/TodayStatus';
import PhotoUpload from '../../components/worker/PhotoUpload';
import Toast from '../../components/common/Toast';
import Loader from '../../components/common/Loader';
import { formatDate } from '../../utils/formatDate';

export default function WorkerDashboard() {
  const { user } = useAuth();
  const { todayLog, weekly, monthly, isLoading, isClocking, isActive, isCompleted, handleToggle } = useClock();
  const { photo, history, isUploading, upload } = usePhotoUpload();
  const [toast, setToast] = useState(null);

  const onClock = async () => {
    try {
      const wasActive = isActive;
      await handleToggle();
      setToast({
        message: wasActive ? 'Ish tugadi!' : 'Ish boshlandi!',
        type: 'success',
      });
    } catch (err) {
      setToast({ message: err.message, type: 'error' });
    }
  };

  const onUpload = async (file) => {
    try {
      await upload(file);
      setToast({ message: 'Rasm yuklandi!', type: 'success' });
    } catch (err) {
      setToast({ message: err.message, type: 'error' });
    }
  };

  const handleInvalidFile = (message) => {
    setToast({ message, type: 'error' });
  };

  if (isLoading) return <Loader size="lg" className="min-h-[60vh]" />;

  return (
    <div className="px-4 py-6 space-y-6 pb-24">
      <div className="text-center">
        <p className="text-gray-500 text-sm">{formatDate(new Date())}</p>
        <h1 className="text-2xl font-bold text-gray-900 mt-1">
          Salom, {user?.name?.split(' ')[0]} 👋
        </h1>
      </div>

      <div className="flex justify-center py-4">
        <ClockButton
          isActive={isActive}
          isCompleted={isCompleted}
          isLoading={isClocking}
          onClick={onClock}
        />
      </div>

      <TodayStatus todayLog={todayLog} weekly={weekly} monthly={monthly} hourlyRate={user?.hourlyRate} />
      <PhotoUpload photo={photo} history={history} isUploading={isUploading} onUpload={onUpload} onInvalidFile={handleInvalidFile} />

      {toast && (
        <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />
      )}
    </div>
  );
}
