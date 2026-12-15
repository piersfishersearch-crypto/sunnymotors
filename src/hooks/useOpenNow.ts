import { useEffect, useState } from 'react';
import { getLagosOpenStatus, type LagosOpenStatus } from '../lib/format';

export function useOpenNow(): LagosOpenStatus {
  const [status, setStatus] = useState<LagosOpenStatus>(() => getLagosOpenStatus());

  useEffect(() => {
    setStatus(getLagosOpenStatus());
    const interval = window.setInterval(() => {
      setStatus(getLagosOpenStatus());
    }, 60_000);
    return () => window.clearInterval(interval);
  }, []);

  return status;
}
