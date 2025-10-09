export const getData = () =>{
    try{
        const data = localStorage.getItem("Installed")
        return data? JSON.parse(data): []
    }catch(err){
       console.log(err) 
       return []
    }
}

export const setData = (product) =>{
    const installed = getData()

    try{
        const isDuplicate = installed.some(p => p.id === product.id)
        if(isDuplicate) return alert("Already installed")
            const updatedList = [...installed, product]

        localStorage.setItem("Installed", JSON.stringify(updatedList))
    } catch(err){
        console.log(err)
    }
}