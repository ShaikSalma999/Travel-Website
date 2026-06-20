import React,{useReducer} from 'react'
import "./UseReducerEg.css"

const initialState = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  password: "",
  confirmPassword: "",
  dob: "",
  address: "",
  city: "",
  country: "",
  errors: {},
};

function reducer(state, action) {
  switch (action.type) {
    case "UPDATE_FIELD":
      return {
        ...state,
        [action.field]: action.value,
      };

    case "SET_ERRORS":
      return {
        ...state,
        errors: action.payload,
      };

    case "RESET":
      return initialState;

    default:
      return state;
  }
}

export default function UseReducerEg() {
    const [state, dispatch] = useReducer(reducer, initialState);

  const validate = () => {
    let errors = {};

    if (!state.firstName.trim())
      errors.firstName = "First Name is required";

    if (!state.lastName.trim())
      errors.lastName = "Last Name is required";

    if (!state.email.trim()) {
      errors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(state.email)) {
      errors.email = "Invalid email format";
    }

    if (!state.phone.trim()) {
      errors.phone = "Phone Number is required";
    } else if (!/^\d{10}$/.test(state.phone)) {
      errors.phone = "Phone Number must be 10 digits";
    }

    if (!state.password) {
      errors.password = "Password is required";
    } else if (state.password.length < 6) {
      errors.password = "Password must be at least 6 characters";
    }

    if (!state.confirmPassword) {
      errors.confirmPassword = "Confirm Password is required";
    } else if (state.password !== state.confirmPassword) {
      errors.confirmPassword = "Passwords do not match";
    }

    if (!state.dob)
      errors.dob = "Date of Birth is required";

    if (!state.address.trim())
      errors.address = "Address is required";

    if (!state.city.trim())
      errors.city = "City is required";

    if (!state.country.trim())
      errors.country = "Country is required";

    return errors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      dispatch({
        type: "SET_ERRORS",
        payload: validationErrors,
      });
    } else {
      alert("Form Submitted Successfully!");

      dispatch({
        type: "SET_ERRORS",
        payload: {},
      });

      dispatch({
        type: "RESET",
      });
    }
  };
  return (
    <div className ="container">
      <form className="form-card" onSubmit={handleSubmit}>
        <h1>Registration Form</h1>

        <div className="input-group">
          <input
            type="text"
            placeholder="Enter Your First Name"
            value={state.firstName}
            onChange={(e) =>
              dispatch({
                type: "UPDATE_FIELD",
                field: "firstName",
                value: e.target.value,
              })
            }
          />
          <span>{state.errors.firstName}</span>
        </div>

        <div className="input-group">
          <input
            type="text"
            placeholder="Enter Your Last Name"
            value={state.lastName}
            onChange={(e) =>
              dispatch({
                type: "UPDATE_FIELD",
                field: "lastName",
                value: e.target.value,
              })
            }
          />
          <span>{state.errors.lastName}</span>
        </div>

        <div className="input-group">
          <input
            type="email"
            placeholder="Enter Your Email"
            value={state.email}
            onChange={(e) =>
              dispatch({
                type: "UPDATE_FIELD",
                field: "email",
                value: e.target.value,
              })
            }
          />
          <span>{state.errors.email}</span>
        </div>

        <div className="input-group">
          <input
            type="text"
            placeholder="Phone Number"
            value={state.phone}
            onChange={(e) =>
              dispatch({
                type: "UPDATE_FIELD",
                field: "phone",
                value: e.target.value,
              })
            }
          />
          <span>{state.errors.phone}</span>
        </div>

        <div className="input-group">
          <input
            type="password"
            placeholder="Enter Password"
            value={state.password}
            onChange={(e) =>
              dispatch({
                type: "UPDATE_FIELD",
                field: "password",
                value: e.target.value,
              })
            }
          />
          <span>{state.errors.password}</span>
        </div>

        <div className="input-group">
          <input
            type="password"
            placeholder="Confirm Password"
            value={state.confirmPassword}
            onChange={(e) =>
              dispatch({
                type: "UPDATE_FIELD",
                field: "confirmPassword",
                value: e.target.value,
              })
            }
          />
          <span>{state.errors.confirmPassword}</span>
        </div>

        <div className="input-group">
          <input
            type="date"
            value={state.dob}
            onChange={(e) =>
              dispatch({
                type: "UPDATE_FIELD",
                field: "dob",
                value: e.target.value,
              })
            }
          />
          <span>{state.errors.dob}</span>
        </div>

        <div className="input-group">
          <textarea
            placeholder="Enter Address"
            value={state.address}
            onChange={(e) =>
              dispatch({
                type: "UPDATE_FIELD",
                field: "address",
                value: e.target.value,
              })
            }
          />
          <span>{state.errors.address}</span>
        </div>

        <div className="input-group">
          <input
            type="text"
            placeholder="Enter City"
            value={state.city}
            onChange={(e) =>
              dispatch({
                type: "UPDATE_FIELD",
                field: "city",
                value: e.target.value,
              })
            }
          />
          <span>{state.errors.city}</span>
        </div>

        <div className="input-group">
          <input
            type="text"
            placeholder="Enter Country"
            value={state.country}
            onChange={(e) =>
              dispatch({
                type: "UPDATE_FIELD",
                field: "country",
                value: e.target.value,
              })
            }
          />
          <span>{state.errors.country}</span>
        </div>

        <div className="button-group">
          <button type="submit">Submit</button>

          <button
            type="button"
            onClick={() => dispatch({ type: "RESET" })}
          >
            Reset
          </button>
        </div>
      </form>
    </div>
  )
}
