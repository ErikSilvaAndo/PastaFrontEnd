import styled from "styled-components";

const Header = styled.header`
    background-color: #333;
    padding: 20px;
    color: white;
    text-align: center;
`;

const Title = styled.h1`
    font-size: 2.5em;
`;

const Nav = styled.nav`
    margin-top: 10px;
`;

const NavLink = styled.a`
    margin: 0 15px
    color: #b1b1b1;
    text-decoration: none;

    &:hover {
        text-decoration: underline;
    }
`;


function StyledComponents() {
  return (
    <Header>
       <Title>
             Styled components
       </Title>
        <Nav>
            <NavLink href="#home">Home</NavLink> <br />

            <NavLink href="#institucional>">Institucional</NavLink> <br />

            <NavLink href="#contato>">Contato</NavLink> <br />
        </Nav>
    </Header>
  );
}

export default StyledComponents;