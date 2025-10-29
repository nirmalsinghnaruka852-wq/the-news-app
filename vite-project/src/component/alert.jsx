
import PropTypes from "prop-types";

const Alert=(props)=>{
    return (
      <div className="fixed top-30 w-full z-10 contanier h-10">
        {props.messageText && (
          <div
            className={`alert alert-${props.type} alert-dismissible fade show`}
            role="alert"
          >
            <strong>{props.type}</strong> {props.messageText}
          </div>
        )}
      </div>
    );
  }

Alert.propTypes = {
  messageText: PropTypes.string, 
  type: PropTypes.string, 
};

export default Alert;
