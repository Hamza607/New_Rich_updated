// import { useEffect } from 'react';
// import { useNavigate, useParams } from 'react-router-dom';
// import { useAuth } from '../../context/AuthContext';
// import { Loader } from '@mantine/core';

// const ConnectMvpComponent = () => {
//   const { user_email, username, training_slug } = useParams();
//   const navigate = useNavigate();
//   const { login, currentUser } = useAuth();

//   useEffect(() => {
//     const handleMagicLink = async () => {
//       try {
//         // If user is not logged in, attempt auto-login
//         if (!currentUser) {        
//           await login(user_email as string, '', true);
//         }

//         if(username && training_slug) {
//             // Redirect to the course URL
//             navigate(`/${username}/${training_slug}`, { replace: true });
//         } else {
//             navigate(`/feed`, { replace: true });
//         }
        
        
//       } catch (error) {
//         console.error('error:', error);
//         // Redirect to login with error or fallback page
//         navigate('/login', { state: { error: 'Invalid or expired link' } });
//       }
//     };

//     handleMagicLink();
//   }, [currentUser, login, navigate, username, training_slug]);

//   return (
//     <div className="flex items-center justify-center min-h-screen">
//       <div className="d-flex justify-content-center p-5">
//         <div className="mt-4 animate-spin p-5">
//           <Loader size="xs" color="white" />
//         </div>
//         <h3>Processing your link...</h3>
//       </div>
//     </div>
//   );
// };

// export default ConnectMvpComponent;