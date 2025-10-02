import React from 'react'
import { getData } from '../utils';
import TourCard from './TourCard';
import { useQuery } from 'react-query';
import { Spinner } from 'reactstrap';

const Tours = () => {

  const {data, isError, isLoading} = useQuery({queryKey:["tours"], queryFn:getData})

  if (isError) return <h3>Error fetching data</h3>

  return (
    <div className='row pt-3 container-fluid' style={{display:'flex', flex:'1', backgroundColor:'rgba(49, 44, 133)', alignItems:'center', justifyContent:'center', maxWidth:'100vw'}}>
      {isLoading && <Spinner>Loading</Spinner>}
      {data && data.map(obj=> 
        <div style={{display:'flex', alignItems:'center', justifyContent:'center', minHeight:'380px'}} key={obj.id} className='kutyuska col-md-3 pb-4'><TourCard {...obj}/></div>
      )}
    </div>
  )
}

export default Tours
