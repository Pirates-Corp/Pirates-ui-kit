import { Dropdown } from 'pirates-ui-kit';

// Every react-select prop is passed through (isMulti, isClearable,
// isSearchable, placeholder...). Use height="auto" when values can wrap.
export default function DropdownMulti() {
  return (
    <Dropdown
      label="Trainers"
      isMulti
      isClearable
      placeholder="Pick trainers"
      width="36rem"
      height="auto"
      options={[
        { value: 'alex', label: 'Alex' },
        { value: 'sam', label: 'Sam' },
        { value: 'jordan', label: 'Jordan' },
        { value: 'riley', label: 'Riley' },
      ]}
    />
  );
}
