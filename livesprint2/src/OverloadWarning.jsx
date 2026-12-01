
const OverloadWarning = ({ isOpen }) => {
    if (isOpen == true) {
        return (
            <p>Overload warning, course load above 16 credits</p>
        );
    } else {
        return (
            <p></p>
        );
    }

}

export default OverloadWarning;
