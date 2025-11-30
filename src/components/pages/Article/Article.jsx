import styled from "./Article.module.css"


function Article(props){
    return(
        
        <div className={styled.article} dir="rtl">
            <h1>{props.title}</h1>
            <p>{props.text}</p>
        </div>
    )
}
export default Article;