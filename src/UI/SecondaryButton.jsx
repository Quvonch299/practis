export const SecondaryButton = ({ text, icon, onClick = () => {} }) => {
  return (
    <button 
      className="flex items-center gap-2 px-5 py-2.5 bg-blue-500 text-white font-semibold rounded-lg transition-all duration-300 hover:bg-blue-700 hover:shadow-lg hover:scale-105 active:bg-blue-300 active:border-blue-300 active:text-white active:scale-95 cursor-pointer"
      onClick={onClick}
    >
      {icon && <span className="text-lg">{icon}</span>}
      <span>{text}</span>
    </button>
  );
};

export default SecondaryButton;
