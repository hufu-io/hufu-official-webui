import Header from '@/components/Header';
import Footer from '@/components/Footer';
import './index.less';

function MainLaoyt(props: any) {
  return (
    <div className="body_box">
      <Header />
      <div>{props.children}</div>
      <Footer />
    </div>
  );
}

export default MainLaoyt;
