function Card(props){

    const{i,data} = props;

    return(
    <div className="card">
        {i === null ? (<p>Nessun linguaggio selezionato</p>) :
          <>
            <h3>{data[i].title}</h3>
            <p>{data[i].description}</p>
          </>
        }
        
      </div>
    );
    }


export default Card;