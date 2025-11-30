import styled from "./header.module.css"
function Header() {
    return (
        <div className={styled.headerwrapper}>
            <div className="contaner"> 
            <div className={styled.Header}>
                <ul>
                    <li>درباره ما</li>
                    <li>تماس با ما</li>
                    <li>لیست مقالات</li>
                </ul>
            </div>
        </div>
        </div>
    )
}
export default Header