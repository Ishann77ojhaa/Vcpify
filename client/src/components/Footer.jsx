const Footer = () => {
  return (
    <footer
      className="w-full max-w-305 mx-auto bg-white/10 backdrop-blur
    xl:rounded-t-x1 px-6 py-4 text-center"
    >
      <p className="text-xs font-medium text-white">
        © {new Date().getFullYear()} Vcpify - All rights reserved.
      </p>
    </footer>
  );
};

export default Footer;
