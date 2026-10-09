
export default  function GenericTable({  columns ,  data, clickEvent} ) {

    return(
        <>

        <div className="centeredTable">
        <div className={["scrollable"].join(' ') }>
        <table className = "scrollTable">
            <thead>
            <tr>
            {
                columns.map(
                   (c,i) => (
                     <th key = {c} >
                        {c}
                        </th>

                   )


                )
            }
            </tr>
            </thead>

        <tbody>
            {

                data.map(
                    (entry,i) => (
                        
                      
                    
                       
                         
                       
                       <tr key={i} onClick={()=>clickEvent(entry) } >

                        {
                        columns.map(
                   (c,i) => (
                     <td key = {entry[i]} >
                        {entry[i] ?? "null"}
                        </td>

                        ) 

                    )
                        }
                        </tr> 
                        
                        
                    
                    
                    )


                )

            }
            </tbody>
        </table>

            </div>
            </div>


            </>
    )

}
