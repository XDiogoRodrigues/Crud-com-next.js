const Loading= () => {
  return (
    <div className="flex flex-col items-center justify-center space-y-3 mt-5">
        <div className="animate-spin rounded-full h-10 w-10 border-4 border-gray-300 border-t-blue-600"></div>
        <p className="text-gray-600 text-sm font-medium animate-pulse">Carregando Informações...</p>
    </div>
  ) 
}

export default Loading