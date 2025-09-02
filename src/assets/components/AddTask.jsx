import styles from "./AddTask.module.css"
function AddTask(valor){
function teste(){
    return 'Metodo dentro do principal'
}
    return(
        <div>
        <h1 className={styles.texto}> Valor do teste: {valor.teste}</h1>
          <h2>{teste()}</h2>    
          </div>
    )
}

export default AddTask  