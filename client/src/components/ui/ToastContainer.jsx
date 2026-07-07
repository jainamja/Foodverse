import { AnimatePresence, motion } from 'framer-motion';
import { useToast } from '../../context/ToastContext';
import { FiCheckCircle, FiXCircle, FiInfo, FiAlertCircle } from 'react-icons/fi';

const ToastContainer = () => {
  const { toasts, removeToast } = useToast();

  const icons = {
    success: <FiCheckCircle className="text-green-400 w-5 h-5" />,
    error: <FiXCircle className="text-red-400 w-5 h-5" />,
    info: <FiInfo className="text-blue-400 w-5 h-5" />,
    warning: <FiAlertCircle className="text-yellow-400 w-5 h-5" />,
  };

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2">
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
            className="glass px-4 py-3 min-w-[300px] flex items-center justify-between shadow-lg"
          >
            <div className="flex items-center gap-3">
              {icons[toast.type]}
              <p className="text-white text-sm font-medium">{toast.message}</p>
            </div>
            <button
              onClick={() => removeToast(toast.id)}
              className="text-gray-400 hover:text-white transition-colors"
            >
              &times;
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};

export default ToastContainer;
