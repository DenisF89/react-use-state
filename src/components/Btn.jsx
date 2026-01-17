function Btn(props){

const{click,selected,i,data} = props;

return(

                <button 
                  onClick={click(i)} 
                  className={`btn ${i === selected ? "active" : ""}`}>
                  {data[i].title}
                </button>

);
}

export default Btn;