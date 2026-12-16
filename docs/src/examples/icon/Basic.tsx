import { Icon } from 'pirates-ui-kit';

// All five props are required. borderProperty is a CSS border
// value applied to some icons; pass "none" for no border.
export default function IconBasic() {
  return (
    <div className="demo-row">
      <Icon iconName="bell" width="24px" height="24px" iconColor="#3185f9" borderProperty="none" />
      <Icon iconName="checkCircle" width="32px" height="32px" iconColor="#1f9d55" borderProperty="none" />
      <Icon iconName="warning" width="40px" height="40px" iconColor="#e5484d" borderProperty="none" />
    </div>
  );
}
