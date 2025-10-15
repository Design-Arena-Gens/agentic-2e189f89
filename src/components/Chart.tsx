'use client';

import { createChart, ColorType } from 'lightweight-charts';
import { useEffect, useRef } from 'react';

export const Chart = () => {
	const chartContainerRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		if (!chartContainerRef.current) return;
		const handleResize = () => {
			chart.applyOptions({ width: chartContainerRef.current!.clientWidth });
		};

		const chart = createChart(chartContainerRef.current, {
			layout: {
				background: {
					type: ColorType.Solid,
					color: '#0a0a0a',
				},
				textColor: '#ededed',
			},
			width: chartContainerRef.current.clientWidth,
			height: 300,
		});
		chart.timeScale().fitContent();

		// eslint-disable-next-line @typescript-eslint/no-explicit-any
		const newSeries = (chart as any).addAreaSeries({
			lineColor: '#2962FF',
			topColor: '#2962FF',
			bottomColor: 'rgba(41, 98, 255, 0.28)',
		});

		const data = [
			{ time: '2019-04-11', value: 80.01 },
			{ time: '2019-04-12', value: 96.63 },
			{ time: '2019-04-13', value: 76.64 },
			{ time: '2019-04-14', value: 81.89 },
			{ time: '2019-04-15', value: 74.43 },
			{ time: '2019-04-16', value: 80.01 },
			{ time: '2019-04-17', value: 96.63 },
			{ time: '2019-04-18', value: 76.64 },
			{ time: '2019-04-19', value: 81.89 },
			{ time: '2019-04-20', value: 74.43 },
		];

		newSeries.setData(data);

		window.addEventListener('resize', handleResize);

		return () => {
			window.removeEventListener('resize', handleResize);

			chart.remove();
		};
	}, []);

	return <div ref={chartContainerRef} className="w-full h-[300px]" />;
};