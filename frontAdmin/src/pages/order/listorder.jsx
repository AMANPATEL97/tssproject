import React from 'react'
import axios from 'axios'
import { useState } from 'react'
import { useEffect } from 'react'

const listorder = () => {
     let [allOrder, setAllOrder] = useState([])
      let [totalAll, setTotalAll] = useState(0)
    let [totalShipped, setTotalShipped] = useState(0)
    let [totalPlaced, setTotalPlaced] = useState(0)
    let [totalOut, setTotalOut] = useState(0)
    let [totalDelivered, setTotalDelivered] = useState(0)
    useEffect(()=>{
        axios
        .get(`${import.meta.env.VITE_APi_URl}/order/getallorder`,{headers : {Authorization : localStorage.getItem("sseccanimda")}})
        .then(response=>{
            // console.log(response.data)
            setAllOrder(response.data.result);
        })
    },[])
     useEffect(()=>{
        axios
        .get(`${import.meta.env.VITE_APi_URl}/order/gettotalallorder`, {headers : {Authorization : localStorage.getItem("sseccanimda")}})
        .then(response=>{
            setTotalAll(response.data.total)
            
        })
    },[])

    let changestatus=(item)=>{
 console.log(item)
    }





  return (
    <>
    <div className="main-panel">
          <div className="content-wrapper pb-0">
     <h2>order : All</h2>
            <div className="page-header flex-wrap">
                <h3>List of All order</h3>
                <div className="table-responsive">
                  <table className="table table-dark table-bordered table-hover table-striped">
                    <thead>
                        <tr>
                            <th>#</th>
                            <th>name</th>
                            <th>product</th>
                            <th>date</th>
                            <th>status</th>
                            <th>Amount</th>
                            <th>D.charge</th>
                              <th>Print</th>
                            </tr>
                            </thead>
                              <tbody>
                        {
                            allOrder.map((item, index)=>{
                                return(
                                    <tr>
                                        <td>{index+1}</td>
                                        <td>{item.user_id ? item.user_id.name : ''}</td>
                                        <td>{item.product_id ? item.product_id.title : ''}</td>
                                        <td>{item.createdAt}</td>
                                        <td>{item.status == 1 ? <span className='badge rounded-pill placed'>Placed</span> : item.status==2 ? <span className='badge rounded-pill shipped'>Shipeed</span> : item.status==3 ? <span className='badge rounded-pill out'>Out For Delivery</span> : <span className='badge rounded-pill delivered'>Delivered</span>}</td>
                                        <td>{item.amount}</td>
                                        <td>{item.charge}</td>
                                        <td><button onClick={()=>changestatus(item)} className='btn btn-sm btn-primary'>shipped</button> </td>
                                    </tr>
                                )
                            })
                        }
                    </tbody>
                            </table>
                            </div>
                </div>
                </div>
                </div>

    </>
  )
}

export default listorder