import { STATUS_LEGEND } from '../../utils/status';

export function StatusLegend() {
	return (
		<div className="status-indicators">
			{STATUS_LEGEND.map(({ name, className }) => (
				<div key={name} className={`status-indicator status-indicator-${className}`}>
					<div className="status-indicator-color" />
					<span>{name}</span>
				</div>
			))}
		</div>
	);
}