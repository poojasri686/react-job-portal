import { ClipLoader } from "react-spinners";

const Spinners = ({ loading }) => {
  const override = {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    margin: '100px auto',
  };

  return (
    <ClipLoader
      color="#4338ca"
      loading={loading}
      cssOverride={override}
      size={150}
    />
  );
};

export default Spinners;
