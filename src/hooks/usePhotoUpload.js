import { useState, useEffect, useCallback } from 'react';
import * as photoService from '../services/photoService';

export function usePhotoUpload() {
  const [photo, setPhoto] = useState(null);
  const [history, setHistory] = useState([]);
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState(null);

  const fetchToday = useCallback(async () => {
    try {
      const todayPhoto = await photoService.getTodayPhoto();
      setPhoto(todayPhoto);
    } catch (err) {
      setError(err.message);
    }
  }, []);

  const fetchHistory = useCallback(async () => {
    try {
      const recentPhotos = await photoService.getHistory(10);
      setHistory(recentPhotos);
    } catch (err) {
      setError(err.message);
    }
  }, []);

  useEffect(() => {
    fetchToday();
    fetchHistory();
  }, [fetchToday, fetchHistory]);

  const upload = async (file) => {
    if (!file) return;
    setIsUploading(true);
    setError(null);
    try {
      const uploaded = await photoService.uploadPhoto(file);
      setPhoto(uploaded);
      await fetchHistory();
      return uploaded;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setIsUploading(false);
    }
  };

  return { photo, history, isUploading, error, upload, refresh: fetchToday };
}
