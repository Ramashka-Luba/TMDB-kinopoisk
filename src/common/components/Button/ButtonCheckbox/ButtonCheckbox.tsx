import s from './ButtonCheckbox.module.css'

type Props = {
    title: string
    id: number
    checked: boolean
    onChange: () => void
}

export const ButtonCheckbox = ({title, id, checked, onChange}: Props) => {
    return (
        <div>
            <input
                className={s.btnCheckbox}
                type="checkbox" id={`${id}`}
                checked={checked}
                onChange={onChange}
            />
            <label
                className={s.btnLabel}
                htmlFor={`${id}`}>
                {title}
            </label>
        </div>
    )
}