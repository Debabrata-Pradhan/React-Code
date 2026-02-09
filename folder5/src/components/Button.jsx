function Button({icon, title, onClick}){
    return(
        <button className="btn" onClick={onClick}>
            <h2>{title}</h2>
        </button>
    )
}

export default Button;