import "./LoadingScreen.css";

interface LoadingScreenProps {
  text?: string;
  isGlobal?: boolean;
}

const LoadingScreen = ({ text = "Đang xử lý...", isGlobal = false }: LoadingScreenProps) => {
  return (
    <div className={isGlobal ? "global-loading-overlay" : "local-loading-wrapper"}>
      <div className="spinner"></div>
      <p className="loading-text">{text}</p>
    </div>
  );
};

export default LoadingScreen;
