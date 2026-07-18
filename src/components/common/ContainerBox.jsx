import PropTypes from "prop-types";
import { Container } from "@mui/material";

function ContainerBox({
  children,
  id,
  sx = {},
  maxWidth = "lg"
}) {
  return (
    <Container
      id={id}
      maxWidth={maxWidth}
      sx={{
        py: {
          xs: 8,
          sm: 10,
          md: 12
        },
        position: "relative",
        ...sx
      }}
    >
      {children}
    </Container>
  );
}

ContainerBox.propTypes = {
  children: PropTypes.node.isRequired,
  id: PropTypes.string,
  maxWidth: PropTypes.oneOf([
    "xs",
    "sm",
    "md",
    "lg",
    "xl",
    false
  ]),
  sx: PropTypes.object
};

export default ContainerBox;