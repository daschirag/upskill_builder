import { useParams } from 'react-router-dom';

const PublicProfile = () => {
  const { id } = useParams();

  return (
    <section>
      <h1>Public Profile</h1>
      <p>Viewing profile for user {id}.</p>
    </section>
  );
};

export default PublicProfile;
